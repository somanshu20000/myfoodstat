import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import { success, created, notFound, serverError, error } from '../utils/response';
import { AuthRequest } from '../middleware/auth';

export async function createReport(req: AuthRequest, res: Response) {
  try {
    const { vendorId, dishId, description, rating } = req.body;
    if (!description) return error(res, 'description is required');
    if (!vendorId && !dishId) return error(res, 'vendorId or dishId is required');

    const report = await prisma.report.create({
      data: {
        vendorId,
        dishId,
        description,
        rating: rating ? parseInt(rating) : 3,
        userId: req.user!.userId,
      },
      include: {
        user: { select: { username: true } },
        vendor: { select: { name: true } },
        dish: { select: { name: true } },
      },
    });

    return created(res, report);
  } catch (err) {
    return serverError(res, err);
  }
}

export async function getReportsByVendor(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const vendor = await prisma.vendor.findUnique({ where: { id } });
    if (!vendor) return notFound(res, 'Vendor');

    const reports = await prisma.report.findMany({
      where: { vendorId: id },
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { username: true } },
        dish: { select: { id: true, name: true } },
      },
    });

    const avgRating =
      reports.length > 0 ? reports.reduce((s, r) => s + r.rating, 0) / reports.length : 0;

    return success(res, { reports, avgRating: parseFloat(avgRating.toFixed(2)), total: reports.length });
  } catch (err) {
    return serverError(res, err);
  }
}
