// hooks/useDishes.ts
// React Query hooks for dish data — integrates with DishCard, AutopsyReportModal
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { dishService, DishListParams, CreateDishPayload } from '../services/dishService';

/** List all dishes, optionally filtered by vendor or search term. */
export function useDishes(params?: DishListParams) {
  return useQuery({
    queryKey: ['dishes', 'list', params],
    queryFn: () => dishService.list(params),
    staleTime: 60_000,
  });
}

/** Fetch a single dish with its test history and reports. */
export function useDish(id: string | undefined) {
  return useQuery({
    queryKey: ['dish', id],
    queryFn: () => dishService.getById(id!),
    enabled: !!id,
    staleTime: 60_000,
  });
}

/** Estimate nutrition for an Indian dish by name. */
export function useNutritionEstimate(dishName: string | undefined, portionGrams = 100) {
  return useQuery({
    queryKey: ['nutrition-estimate', dishName, portionGrams],
    queryFn: () => dishService.estimateNutrition(dishName!, portionGrams),
    enabled: !!dishName && dishName.length > 2,
    staleTime: Infinity, // estimates don't change
  });
}

/** Mutation to create a new dish. Used by ContributionFlow. */
export function useCreateDish() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateDishPayload) => dishService.create(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['dishes'] });
    },
  });
}
