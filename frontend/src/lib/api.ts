// API client for MyFoodStat
// Install: npm install @tanstack/react-query axios react-leaflet leaflet @types/leaflet

import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('mfs_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('mfs_token');
      localStorage.removeItem('mfs_user');
    }
    return Promise.reject(err);
  }
);

// ──────────────── Auth ────────────────
export const authApi = {
  register: (data: { email: string; username: string; password: string }) =>
    api.post('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),
  me: () => api.get('/auth/me'),
};

// ──────────────── Vendors ────────────────
export const vendorsApi = {
  list: (params?: Record<string, string | number>) => api.get('/vendors', { params }),
  byId: (id: string) => api.get(`/vendors/${id}`),
  create: (data: unknown) => api.post('/vendors', data),
  nearby: (lat: number, lng: number, radius = 5) =>
    api.get('/vendors/nearby', { params: { lat, lng, radius } }),
  dashboard: (id: string) => api.get(`/vendors/${id}/dashboard`),
};

// ──────────────── Dishes ────────────────
export const dishesApi = {
  list: (params?: Record<string, string>) => api.get('/dishes', { params }),
  byId: (id: string) => api.get(`/dishes/${id}`),
  create: (data: unknown) => api.post('/dishes', data),
  estimateNutrition: (dishName: string, portionGrams?: number) =>
    api.post('/dishes/estimate-nutrition', { dishName, portionGrams }),
};

// ──────────────── Tests ────────────────
export const testsApi = {
  create: (data: FormData) =>
    api.post('/tests', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  byDish: (dishId: string) => api.get(`/tests/${dishId}`),
};

// ──────────────── Reports ────────────────
export const reportsApi = {
  create: (data: unknown) => api.post('/reports', data),
  byVendor: (vendorId: string) => api.get(`/reports/vendor/${vendorId}`),
};

// ──────────────── Map ────────────────
export const mapApi = {
  vendors: () => api.get('/map/vendors'),
  reports: () => api.get('/map/reports'),
};
