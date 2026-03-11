export type Role = 'USER' | 'VENDOR' | 'ADMIN';
export type TestResult = 'PASS' | 'FAIL' | 'PENDING';
export type MarkerColor = 'blue' | 'red' | 'yellow';

export interface User {
  id: string;
  email: string;
  username: string;
  role: Role;
  createdAt: string;
}

export interface Vendor {
  id: string;
  name: string;
  address: string;
  city: string;
  latitude: number;
  longitude: number;
  foodType: string;
  transparencyScore: number;
  isVerified: boolean;
  imageUrl?: string;
  phone?: string;
  operatingHours?: string;
  createdAt: string;
  _count?: { dishes: number; reports: number; observations?: number };
}

export interface Dish {
  id: string;
  name: string;
  vendorId: string;
  calories?: number;
  protein?: number;
  carbs?: number;
  fat?: number;
  fiber?: number;
  sodium?: number;
  ingredients: string[];
  price?: number;
  imageUrl?: string;
  createdAt: string;
  vendor?: Pick<Vendor, 'id' | 'name' | 'city'>;
  _count?: { foodTests: number; reports: number };
}

export interface FoodTest {
  id: string;
  dishId: string;
  testType: string;
  result: TestResult;
  evidenceImage?: string;
  notes?: string;
  userId: string;
  createdAt: string;
  user?: { username: string };
  dish?: { name: string };
}

export interface Report {
  id: string;
  vendorId?: string;
  dishId?: string;
  description: string;
  rating: number;
  userId: string;
  createdAt: string;
  user?: { username: string };
  vendor?: { name: string };
  dish?: { id: string; name: string };
}

export interface Observation {
  id: string;
  vendorId: string;
  userId: string;
  message: string;
  createdAt: string;
  user?: { username: string };
}

export interface GeoJSONFeature {
  type: 'Feature';
  geometry: { type: 'Point'; coordinates: [number, number] };
  properties: {
    id: string;
    name: string;
    address: string;
    city: string;
    foodType: string;
    transparencyScore: number;
    isVerified: boolean;
    dishCount: number;
    reportCount: number;
    markerColor: MarkerColor;
  };
}

export interface GeoJSONCollection {
  type: 'FeatureCollection';
  features: GeoJSONFeature[];
}

export interface NutritionEstimate {
  dishName: string;
  portionGrams: number;
  estimated: { calories: number; protein: number; carbs: number; fat: number };
  note: string;
}

export interface VendorDashboard {
  vendor: Vendor;
  dishes: Dish[];
  reports: Report[];
  recentObservations: Observation[];
  testStats: Array<{ result: TestResult; _count: number }>;
  avgRating: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

export interface PaginatedResponse<T> {
  vendors: T[];
  total: number;
  page: number;
  limit: number;
}
