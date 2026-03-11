import { Request, Response } from 'express';
import prisma from '../utils/prisma';
import { success, created, notFound, serverError, error } from '../utils/response';
import { AuthRequest } from '../middleware/auth';

export async function getDishes(req: Request, res: Response) {
  try {
    const { vendorId, search } = req.query;
    const where: Record<string, unknown> = {};
    if (vendorId) where.vendorId = vendorId as string;
    if (search) where.name = { contains: search as string, mode: 'insensitive' };

    const dishes = await prisma.dish.findMany({
      where,
      include: {
        vendor: { select: { id: true, name: true, city: true } },
        _count: { select: { foodTests: true, reports: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return success(res, dishes);
  } catch (err) {
    return serverError(res, err);
  }
}

export async function getDishById(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const dish = await prisma.dish.findUnique({
      where: { id },
      include: {
        vendor: true,
        foodTests: {
          orderBy: { createdAt: 'desc' },
          take: 10,
          include: { user: { select: { username: true } } },
        },
        reports: {
          orderBy: { createdAt: 'desc' },
          take: 10,
          include: { user: { select: { username: true } } },
        },
      },
    });
    if (!dish) return notFound(res, 'Dish');
    return success(res, dish);
  } catch (err) {
    return serverError(res, err);
  }
}

export async function createDish(req: AuthRequest, res: Response) {
  try {
    const { name, vendorId, calories, protein, carbs, fat, fiber, sodium, ingredients, price } =
      req.body;

    if (!name || !vendorId) return error(res, 'name and vendorId are required');

    const vendor = await prisma.vendor.findUnique({ where: { id: vendorId } });
    if (!vendor) return notFound(res, 'Vendor');

    const dish = await prisma.dish.create({
      data: {
        name,
        vendorId,
        calories: calories ? parseFloat(calories) : null,
        protein: protein ? parseFloat(protein) : null,
        carbs: carbs ? parseFloat(carbs) : null,
        fat: fat ? parseFloat(fat) : null,
        fiber: fiber ? parseFloat(fiber) : null,
        sodium: sodium ? parseFloat(sodium) : null,
        ingredients: ingredients || [],
        price: price ? parseFloat(price) : null,
      },
    });

    return created(res, dish);
  } catch (err) {
    return serverError(res, err);
  }
}

export async function estimateNutrition(req: Request, res: Response) {
  try {
    const { dishName, portionGrams = 100 } = req.body;
    if (!dishName) return error(res, 'dishName is required');

    // Basic nutrition estimates for common Indian dishes
    const nutritionDb: Record<string, { calories: number; protein: number; carbs: number; fat: number }> = {
      'biryani': { calories: 290, protein: 15, carbs: 40, fat: 8 },
      'butter chicken': { calories: 220, protein: 25, carbs: 8, fat: 10 },
      'dal makhani': { calories: 180, protein: 9, carbs: 22, fat: 7 },
      'naan': { calories: 262, protein: 9, carbs: 45, fat: 5 },
      'samosa': { calories: 308, protein: 6, carbs: 32, fat: 18 },
      'vada pav': { calories: 290, protein: 7, carbs: 42, fat: 11 },
      'idli': { calories: 39, protein: 2, carbs: 8, fat: 0.1 },
      'dosa': { calories: 133, protein: 3, carbs: 24, fat: 3 },
      'chole bhature': { calories: 450, protein: 12, carbs: 65, fat: 17 },
      'paneer tikka': { calories: 265, protein: 18, carbs: 8, fat: 18 },
    };

    const key = dishName.toLowerCase();
    let estimated = nutritionDb[key];

    if (!estimated) {
      // Rough generic fallback
      estimated = { calories: 250, protein: 10, carbs: 35, fat: 8 };
    }

    const multiplier = parseInt(portionGrams) / 100;

    return success(res, {
      dishName,
      portionGrams: parseInt(portionGrams),
      estimated: {
        calories: Math.round(estimated.calories * multiplier),
        protein: parseFloat((estimated.protein * multiplier).toFixed(1)),
        carbs: parseFloat((estimated.carbs * multiplier).toFixed(1)),
        fat: parseFloat((estimated.fat * multiplier).toFixed(1)),
      },
      note: 'Values are estimates. Actual nutrition may vary by recipe and preparation.',
    });
  } catch (err) {
    return serverError(res, err);
  }
}
