import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
export declare function getDishes(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function getDishById(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function createDish(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function estimateNutrition(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=dishes.controller.d.ts.map