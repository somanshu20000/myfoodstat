import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
export declare function getVendors(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function getVendorById(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function createVendor(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function getNearbyVendors(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function getVendorDashboard(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=vendors.controller.d.ts.map