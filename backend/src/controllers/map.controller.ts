import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import { cacheGet, cacheSet } from '../utils/redis';
import { success, serverError } from '../utils/response';

export async function getMapVendors(req: Request, res: Response) {
  try {
    const cacheKey = 'vendors:map:all';
    const cached = await cacheGet(cacheKey);
    if (cached) {
      res.setHeader('Content-Type', 'application/json');
      return res.send(cached);
    }

    const vendors = await prisma.vendor.findMany({
      select: {
        id: true,
        name: true,
        address: true,
        city: true,
        latitude: true,
        longitude: true,
        foodType: true,
        transparencyScore: true,
        isVerified: true,
        _count: { select: { dishes: true, reports: true } },
      },
    });

    const geojson = {
      type: 'FeatureCollection',
      features: vendors.map((v) => ({
        type: 'Feature',
        geometry: { type: 'Point', coordinates: [v.longitude, v.latitude] },
        properties: {
          id: v.id,
          name: v.name,
          address: v.address,
          city: v.city,
          foodType: v.foodType,
          transparencyScore: v.transparencyScore,
          isVerified: v.isVerified,
          dishCount: v._count.dishes,
          reportCount: v._count.reports,
          markerColor: v.isVerified ? 'blue' : v.transparencyScore < 40 ? 'red' : 'yellow',
        },
      })),
    };

    const payload = JSON.stringify({ success: true, data: geojson });
    await cacheSet(cacheKey, payload, 60);
    res.setHeader('Content-Type', 'application/json');
    return res.send(payload);
  } catch (err) {
    return serverError(res, err);
  }
}

export async function getMapReports(req: Request, res: Response) {
  try {
    const reports = await prisma.report.findMany({
      where: { vendor: { isNot: null } },
      include: {
        vendor: { select: { id: true, name: true, latitude: true, longitude: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: 200,
    });

    const geojson = {
      type: 'FeatureCollection',
      features: reports
        .filter((r) => r.vendor)
        .map((r) => ({
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [r.vendor!.longitude, r.vendor!.latitude],
          },
          properties: {
            reportId: r.id,
            vendorId: r.vendor!.id,
            vendorName: r.vendor!.name,
            rating: r.rating,
            description: r.description.slice(0, 100),
            createdAt: r.createdAt,
          },
        })),
    };

    return success(res, geojson);
  } catch (err) {
    return serverError(res, err);
  }
}
