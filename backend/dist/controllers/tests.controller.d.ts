import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
export declare function createTest(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function getTestsByDish(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=tests.controller.d.ts.map