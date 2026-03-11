// services/testService.ts
// Integrates with AutopsyReportModal, ContributionFlow
import { api } from '../lib/api';
import { FoodTest } from '../types';

export interface CreateTestPayload {
  dishId: string;
  testType: string;
  result?: 'PASS' | 'FAIL' | 'PENDING';
  notes?: string;
  evidenceImage?: File;
}

export const testService = {
  /** Submit a food authenticity test (requires auth).
   *  Automatically recalculates vendor transparency score on the backend. */
  create: async (payload: CreateTestPayload): Promise<FoodTest> => {
    const fd = new FormData();
    fd.append('dishId', payload.dishId);
    fd.append('testType', payload.testType);
    if (payload.result) fd.append('result', payload.result);
    if (payload.notes) fd.append('notes', payload.notes);
    if (payload.evidenceImage) fd.append('evidenceImage', payload.evidenceImage);

    const res = await api.post('/tests', fd, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data.data as FoodTest;
  },

  /** Get all food tests for a specific dish */
  byDish: async (dishId: string): Promise<FoodTest[]> => {
    const res = await api.get(`/tests/${dishId}`);
    return res.data.data as FoodTest[];
  },
};
