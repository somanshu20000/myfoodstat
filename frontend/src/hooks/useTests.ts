// hooks/useTests.ts
// React Query hooks for food test data — integrates with AutopsyReportModal, ContributionFlow
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { testService, CreateTestPayload } from '../services/testService';

/** Fetch all food tests for a specific dish.
 *  Used by AutopsyReportModal to render the tests list and safety score. */
export function useTests(dishId: string | undefined) {
  return useQuery({
    queryKey: ['tests', 'dish', dishId],
    queryFn: () => testService.byDish(dishId!),
    enabled: !!dishId,
    staleTime: 30_000,
  });
}

/** Mutation to submit a food authenticity test.
 *  Automatically invalidates the dish and vendor query caches on success.
 *  Used by ContributionFlow test step. */
export function useCreateTest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateTestPayload) => testService.create(payload),
    onSuccess: (_, variables) => {
      // Invalidate the dish's test list so AutopsyReportModal refreshes
      qc.invalidateQueries({ queryKey: ['tests', 'dish', variables.dishId] });
      // Invalidate vendor map cache (transparency score may have changed)
      qc.invalidateQueries({ queryKey: ['vendors', 'map'] });
      qc.invalidateQueries({ queryKey: ['vendors', 'list'] });
    },
  });
}
