// services/vendorService.ts
// Thin service wrappers — integrates with VendorCard, FoodMap, ContributionFlow
import { api } from '../lib/api';
import { Vendor, GeoJSONCollection, VendorDashboard } from '../types';

export interface VendorListParams {
  city?: string;
  foodType?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export interface VendorListResponse {
  vendors: Vendor[];
  total: number;
  page: number;
  limit: number;
}

export interface CreateVendorPayload {
  name: string;
  address: string;
  city: string;
  latitude: number;
  longitude: number;
  foodType: string;
  phone?: string;
  operatingHours?: string;
}

export const vendorService = {
  /** List vendors with optional filters and pagination */
  list: async (params?: VendorListParams): Promise<VendorListResponse> => {
    const res = await api.get('/vendors', { params });
    return res.data.data as VendorListResponse;
  },

  /** Get full vendor profile (includes dishes, reports, observations) */
  getById: async (id: string): Promise<Vendor> => {
    const res = await api.get(`/vendors/${id}`);
    return res.data.data as Vendor;
  },

  /** Create a new vendor (requires auth token) */
  create: async (payload: CreateVendorPayload): Promise<Vendor> => {
    const res = await api.post('/vendors', payload);
    return res.data.data as Vendor;
  },

  /** Find vendors near a lat/lng point within radiusKm */
  nearby: async (lat: number, lng: number, radiusKm = 5): Promise<Vendor[]> => {
    const res = await api.get('/vendors/nearby', {
      params: { lat, lng, radius: radiusKm },
    });
    return res.data.data as Vendor[];
  },

  /** Get vendor analytics dashboard data (requires auth) */
  dashboard: async (vendorId: string): Promise<VendorDashboard> => {
    const res = await api.get(`/vendors/${vendorId}/dashboard`);
    return res.data.data as VendorDashboard;
  },

  /** Get all vendors as GeoJSON (used by FoodMap) */
  mapGeoJSON: async (): Promise<GeoJSONCollection> => {
    const res = await api.get('/map/vendors');
    return res.data.data as GeoJSONCollection;
  },
};
