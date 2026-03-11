// hooks/useVendors.ts
// React Query hooks for vendor data — integrates with VendorCard, FoodMap, Home
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { vendorService, VendorListParams, CreateVendorPayload } from '../services/vendorService';

/** List vendors with optional filters. Used on Home and browsing pages. */
export function useVendors(params?: VendorListParams) {
  return useQuery({
    queryKey: ['vendors', 'list', params],
    queryFn: () => vendorService.list(params),
    staleTime: 60_000,
  });
}

/** Fetch a single vendor by ID. Used on VendorPage. */
export function useVendor(id: string | undefined) {
  return useQuery({
    queryKey: ['vendor', id],
    queryFn: () => vendorService.getById(id!),
    enabled: !!id,
    staleTime: 60_000,
  });
}

/** Fetch vendor analytics. Used on Dashboard / VendorDashboard. */
export function useVendorDashboard(vendorId: string | undefined) {
  return useQuery({
    queryKey: ['vendor', vendorId, 'dashboard'],
    queryFn: () => vendorService.dashboard(vendorId!),
    enabled: !!vendorId,
    staleTime: 30_000,
  });
}

/** Fetch nearby vendors. Used on FoodMap for location-aware filtering. */
export function useNearbyVendors(lat?: number, lng?: number, radius = 5) {
  return useQuery({
    queryKey: ['vendors', 'nearby', lat, lng, radius],
    queryFn: () => vendorService.nearby(lat!, lng!, radius),
    enabled: lat != null && lng != null,
    staleTime: 60_000,
  });
}

/** Fetch all vendors as GeoJSON. Used by FoodMap component. */
export function useVendorMapData() {
  return useQuery({
    queryKey: ['vendors', 'map'],
    queryFn: () => vendorService.mapGeoJSON(),
    staleTime: 60_000,
  });
}

/** Mutation to create a new vendor. Used by ContributionFlow. */
export function useCreateVendor() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateVendorPayload) => vendorService.create(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['vendors'] });
    },
  });
}
