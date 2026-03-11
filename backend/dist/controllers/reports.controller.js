"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createReport = createReport;
exports.getReportsByVendor = getReportsByVendor;
const prisma_1 = __importDefault(require("../utils/prisma"));
const response_1 = require("../utils/response");
async function createReport(req, res) {
    try {
        const { vendorId, dishId, description, rating } = req.body;
        if (!description)
            return (0, response_1.error)(res, 'description is required');
        if (!vendorId && !dishId)
            return (0, response_1.error)(res, 'vendorId or dishId is required');
        const report = await prisma_1.default.report.create({
            data: {
                vendorId,
                dishId,
                description,
                rating: rating ? parseInt(rating) : 3,
                userId: req.user.userId,
            },
            include: {
                user: { select: { username: true } },
                vendor: { select: { name: true } },
                dish: { select: { name: true } },
            },
        });
        return (0, response_1.created)(res, report);
    }
    catch (err) {
        return (0, response_1.serverError)(res, err);
    }
}
async function getReportsByVendor(req, res) {
    try {
        const { id } = req.params;
        const vendor = await prisma_1.default.vendor.findUnique({ where: { id } });
        if (!vendor)
            return (0, response_1.notFound)(res, 'Vendor');
        const reports = await prisma_1.default.report.findMany({
            where: { vendorId: id },
            orderBy: { createdAt: 'desc' },
            include: {
                user: { select: { username: true } },
                dish: { select: { id: true, name: true } },
            },
        });
        const avgRating = reports.length > 0 ? reports.reduce((s, r) => s + r.rating, 0) / reports.length : 0;
        return (0, response_1.success)(res, { reports, avgRating: parseFloat(avgRating.toFixed(2)), total: reports.length });
    }
    catch (err) {
        return (0, response_1.serverError)(res, err);
    }
}
//# sourceMappingURL=reports.controller.js.map