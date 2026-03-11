"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getVendors = getVendors;
exports.getVendorById = getVendorById;
exports.createVendor = createVendor;
exports.getNearbyVendors = getNearbyVendors;
exports.getVendorDashboard = getVendorDashboard;
const prisma_1 = __importDefault(require("../utils/prisma"));
const redis_1 = require("../utils/redis");
const response_1 = require("../utils/response");
async function getVendors(req, res) {
    try {
        const { city, foodType, page = '1', limit = '20', search } = req.query;
        const pageNum = Math.max(1, Number(page) || 1);
        const limitNum = Math.min(50, Math.max(1, Number(limit) || 20));
        const normalizedQuery = { city, foodType, page: pageNum, limit: limitNum, search };
        const cacheKey = `vendors:list:${JSON.stringify(normalizedQuery)}`;
        const cached = await (0, redis_1.cacheGet)(cacheKey);
        if (cached)
            return (0, response_1.success)(res, JSON.parse(cached));
        const skip = (pageNum - 1) * limitNum;
        const where = {};
        if (city)
            where.city = { contains: city, mode: 'insensitive' };
        if (foodType)
            where.foodType = { contains: foodType, mode: 'insensitive' };
        if (search) {
            where.OR = [
                { name: { contains: search, mode: 'insensitive' } },
                { address: { contains: search, mode: 'insensitive' } },
            ];
        }
        const [vendors, total] = await Promise.all([
            prisma_1.default.vendor.findMany({
                where,
                skip,
                take: limitNum,
                orderBy: { transparencyScore: 'desc' },
                include: {
                    _count: { select: { dishes: true, reports: true } },
                },
            }),
            prisma_1.default.vendor.count({ where }),
        ]);
        const result = { vendors, total, page: pageNum, limit: limitNum };
        await (0, redis_1.cacheSet)(cacheKey, JSON.stringify(result), 60);
        return (0, response_1.success)(res, result);
    }
    catch (err) {
        return (0, response_1.serverError)(res, err);
    }
}
async function getVendorById(req, res) {
    try {
        const { id } = req.params;
        const vendor = await prisma_1.default.vendor.findUnique({
            where: { id },
            include: {
                dishes: {
                    include: {
                        _count: { select: { foodTests: true } },
                    },
                },
                reports: {
                    orderBy: { createdAt: 'desc' },
                    take: 10,
                    include: { user: { select: { username: true } } },
                },
                observations: {
                    orderBy: { createdAt: 'desc' },
                    take: 5,
                    include: { user: { select: { username: true } } },
                },
                _count: { select: { dishes: true, reports: true } },
            },
        });
        if (!vendor)
            return (0, response_1.notFound)(res, 'Vendor');
        return (0, response_1.success)(res, vendor);
    }
    catch (err) {
        return (0, response_1.serverError)(res, err);
    }
}
async function createVendor(req, res) {
    try {
        const { name, address, city, latitude, longitude, foodType, phone, operatingHours } = req.body;
        if (!name || !address || !city || latitude == null || longitude == null || !foodType) {
            return (0, response_1.error)(res, 'Missing required fields');
        }
        const vendor = await prisma_1.default.vendor.create({
            data: {
                name,
                address,
                city,
                latitude: parseFloat(latitude),
                longitude: parseFloat(longitude),
                foodType,
                phone,
                operatingHours,
                createdById: req.user.userId,
            },
        });
        await (0, redis_1.cacheDel)('vendors:map:all');
        return (0, response_1.created)(res, vendor);
    }
    catch (err) {
        return (0, response_1.serverError)(res, err);
    }
}
async function getNearbyVendors(req, res) {
    try {
        const { lat, lng, radius = '5' } = req.query;
        if (!lat || !lng)
            return (0, response_1.error)(res, 'lat and lng are required');
        const latNum = parseFloat(lat);
        const lngNum = parseFloat(lng);
        const radiusKm = parseFloat(radius);
        // Haversine approximation using bounding box
        const latDelta = radiusKm / 111;
        const lngDelta = radiusKm / (111 * Math.cos((latNum * Math.PI) / 180));
        const vendors = await prisma_1.default.vendor.findMany({
            where: {
                latitude: { gte: latNum - latDelta, lte: latNum + latDelta },
                longitude: { gte: lngNum - lngDelta, lte: lngNum + lngDelta },
            },
            include: {
                _count: { select: { dishes: true, reports: true } },
            },
        });
        return (0, response_1.success)(res, vendors);
    }
    catch (err) {
        return (0, response_1.serverError)(res, err);
    }
}
async function getVendorDashboard(req, res) {
    try {
        const { id } = req.params;
        const vendor = await prisma_1.default.vendor.findUnique({ where: { id } });
        if (!vendor)
            return (0, response_1.notFound)(res, 'Vendor');
        const [dishes, reports, recentObservations, testStats] = await Promise.all([
            prisma_1.default.dish.findMany({
                where: { vendorId: id },
                include: { _count: { select: { foodTests: true, reports: true } } },
            }),
            prisma_1.default.report.findMany({
                where: { vendorId: id },
                orderBy: { createdAt: 'desc' },
                take: 20,
                include: { user: { select: { username: true } } },
            }),
            prisma_1.default.observation.findMany({
                where: { vendorId: id },
                orderBy: { createdAt: 'desc' },
                take: 5,
                include: { user: { select: { username: true } } },
            }),
            prisma_1.default.foodTest.groupBy({
                by: ['result'],
                where: { dish: { vendorId: id } },
                _count: true,
            }),
        ]);
        const avgRating = reports.length > 0 ? reports.reduce((sum, r) => sum + r.rating, 0) / reports.length : 0;
        return (0, response_1.success)(res, {
            vendor,
            dishes,
            reports,
            recentObservations,
            testStats,
            avgRating: parseFloat(avgRating.toFixed(2)),
        });
    }
    catch (err) {
        return (0, response_1.serverError)(res, err);
    }
}
//# sourceMappingURL=vendors.controller.js.map