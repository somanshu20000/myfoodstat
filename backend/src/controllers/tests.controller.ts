import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import { success, created, notFound, serverError, error } from '../utils/response';
import { AuthRequest } from '../middleware/auth';

export async function createTest(req: AuthRequest, res: Response) {
  try {
    const { dishId, testType, result, notes } = req.body;

    if (!dishId || !testType) return error(res, 'dishId and testType are required');

    const dish = await prisma.dish.findUnique({ where: { id: dishId } });
    if (!dish) return notFound(res, 'Dish');

    const test = await prisma.foodTest.create({
      data: {
        dishId,
        testType,
        result: result || 'PENDING',
        notes,
        userId: req.user!.userId,
        evidenceImage: (req as Request & { file?: { path: string } }).file?.path,
      },
      include: {
        dish: { select: { name: true } },
        user: { select: { username: true } },
      },
    });

    // Update vendor transparency score
    await recalculateTransparencyScore(dish.vendorId);

    return created(res, test);
  } catch (err) {
    return serverError(res, err);
  }
}

export async function getTestsByDish(req: Request, res: Response) {
  try {
    const { dishId } = req.params;
    const tests = await prisma.foodTest.findMany({
      where: { dishId },
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { username: true } } },
    });
    return success(res, tests);
  } catch (err) {
    return serverError(res, err);
  }
}

async function recalculateTransparencyScore(vendorId: string) {
  const tests = await prisma.foodTest.findMany({
    where: { dish: { vendorId } },
  });

  if (tests.length === 0) return;

  const passed = tests.filter((t) => t.result === 'PASS').length;
  const score = (passed / tests.length) * 100;

  await prisma.vendor.update({
    where: { id: vendorId },
    data: { transparencyScore: parseFloat(score.toFixed(2)) },
  });
}
