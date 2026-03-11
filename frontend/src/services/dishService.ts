// services/dishService.ts
// Integrates with DishCard, AutopsyReportModal, ContributionFlow
import { api } from '../lib/api';
import { Dish, NutritionEstimate } from '../types';

export interface DishListParams {
  vendorId?: string;
  search?: string;
}

export interface CreateDishPayload {
  name: string;
  vendorId: string;
  calories?: number;
  protein?: number;
  carbs?: number;
  fat?: number;
  fiber?: number;
  sodium?: number;
  ingredients?: string[];
  price?: number;
}

export const dishService = {
  /** List dishes, optionally filtered by vendor or search term */
  list: async (params?: DishListParams): Promise<Dish[]> => {
    const res = await api.get('/dishes', { params });
    return res.data.data as Dish[];
  },

  /** Get dish detail including food tests and reports */
  getById: async (id: string): Promise<Dish> => {
    const res = await api.get(`/dishes/${id}`);
    return res.data.data as Dish;
  },

  /** Add a new dish to a vendor (requires auth) */
  create: async (payload: CreateDishPayload): Promise<Dish> => {
    const res = await api.post('/dishes', payload);
    return res.data.data as Dish;
  },

  /** Estimate nutrition for an Indian dish by name */
  estimateNutrition: async (
    dishName: string,
    portionGrams = 100,
  ): Promise<NutritionEstimate> => {
    const res = await api.post('/dishes/estimate-nutrition', { dishName, portionGrams });
    return res.data.data as NutritionEstimate;
  },
};
