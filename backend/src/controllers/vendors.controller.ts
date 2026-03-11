import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import { cacheGet, cacheSet, cacheDel } from '../utils/redis';
import { success, created, notFound, serverError, error } from '../utils/response';
import { AuthRequest } from '../middleware/auth';

export async function getVendors(req: Request, res: Response) {
  try {
    const { city, foodType, page = '1', limit = '20', search } = req.query;

    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.min(50, Math.max(1, Number(limit) || 20));
    const normalizedQuery = { city, foodType, page: pageNum, limit: limitNum, search };
    const cacheKey = `vendors:list:${JSON.stringify(normalizedQuery)}`;
    const cached = await cacheGet(cacheKey);
    if (cached) return success(res, JSON.parse(cached));

    const skip = (pageNum - 1) * limitNum;
    const where: Record<string, unknown> = {};
    if (city) where.city = { contains: city as string, mode: 'insensitive' };
    if (foodType) where.foodType = { contains: foodType as string, mode: 'insensitive' };
    if (search) {
      where.OR = [
        { name: { contains: search as string, mode: 'insensitive' } },
        { address: { contains: search as string, mode: 'insensitive' } },
      ];
    }

    const [vendors, total] = await Promise.all([
      prisma.vendor.findMany({
        where,
        skip,
        take: limitNum,
        orderBy: { transparencyScore: 'desc' },
        include: {
          _count: { select: { dishes: true, reports: true } },
        },
      }),
      prisma.vendor.count({ where }),
    ]);

    const result = { vendors, total, page: pageNum, limit: limitNum };
    await cacheSet(cacheKey, JSON.stringify(result), 60);
    return success(res, result);
  } catch (err) {
    return serverError(res, err);
  }
}

export async function getVendorById(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const vendor = await prisma.vendor.findUnique({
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
    if (!vendor) return notFound(res, 'Vendor');
    return success(res, vendor);
  } catch (err) {
    return serverError(res, err);
  }
}

export async function createVendor(req: AuthRequest, res: Response) {
  try {
    const { name, address, city, latitude, longitude, foodType, phone, operatingHours } = req.body;

    if (!name || !address || !city || latitude == null || longitude == null || !foodType) {
      return error(res, 'Missing required fields');
    }

    const vendor = await prisma.vendor.create({
      data: {
        name,
        address,
        city,
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
        foodType,
        phone,
        operatingHours,
        createdById: req.user!.userId,
      },
    });

    await cacheDel('vendors:map:all');
    return created(res, vendor);
  } catch (err) {
    return serverError(res, err);
  }
}

export async function getNearbyVendors(req: Request, res: Response) {
  try {
    const { lat, lng, radius = '5' } = req.query;
    if (!lat || !lng) return error(res, 'lat and lng are required');

    const latNum = parseFloat(lat as string);
    const lngNum = parseFloat(lng as string);
    const radiusKm = parseFloat(radius as string);

    // Haversine approximation using bounding box
    const latDelta = radiusKm / 111;
    const lngDelta = radiusKm / (111 * Math.cos((latNum * Math.PI) / 180));

    const vendors = await prisma.vendor.findMany({
      where: {
        latitude: { gte: latNum - latDelta, lte: latNum + latDelta },
        longitude: { gte: lngNum - lngDelta, lte: lngNum + lngDelta },
      },
      include: {
        _count: { select: { dishes: true, reports: true } },
      },
    });

    return success(res, vendors);
  } catch (err) {
    return serverError(res, err);
  }
}

export async function getVendorDashboard(req: AuthRequest, res: Response) {
  try {
    const { id } = req.params;
    const vendor = await prisma.vendor.findUnique({ where: { id } });
    if (!vendor) return notFound(res, 'Vendor');

    const [dishes, reports, recentObservations, testStats] = await Promise.all([
      prisma.dish.findMany({
        where: { vendorId: id },
        include: { _count: { select: { foodTests: true, reports: true } } },
      }),
      prisma.report.findMany({
        where: { vendorId: id },
        orderBy: { createdAt: 'desc' },
        take: 20,
        include: { user: { select: { username: true } } },
      }),
      prisma.observation.findMany({
        where: { vendorId: id },
        orderBy: { createdAt: 'desc' },
        take: 5,
        include: { user: { select: { username: true } } },
      }),
      prisma.foodTest.groupBy({
        by: ['result'],
        where: { dish: { vendorId: id } },
        _count: true,
      }),
    ]);

    const avgRating =
      reports.length > 0 ? reports.reduce((sum, r) => sum + r.rating, 0) / reports.length : 0;

    return success(res, {
      vendor,
      dishes,
      reports,
      recentObservations,
      testStats,
      avgRating: parseFloat(avgRating.toFixed(2)),
    });
  } catch (err) {
    return serverError(res, err);
  }
}
