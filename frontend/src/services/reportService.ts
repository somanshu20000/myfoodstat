// services/reportService.ts
import { api } from '../lib/api';
import { Report } from '../types';

export interface CreateReportPayload {
  vendorId?: string;
  dishId?: string;
  description: string;
  rating?: number; // 1-5
}

export interface VendorReportSummary {
  reports: Report[];
  avgRating: number;
  total: number;
}

export const reportService = {
  /** Submit a community report about a vendor or dish (requires auth) */
  create: async (payload: CreateReportPayload): Promise<Report> => {
    const res = await api.post('/reports', payload);
    return res.data.data as Report;
  },

  /** Get all community reports for a vendor, with average rating */
  byVendor: async (vendorId: string): Promise<VendorReportSummary> => {
    const res = await api.get(`/reports/vendor/${vendorId}`);
    return res.data.data as VendorReportSummary;
  },
};
