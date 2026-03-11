import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
export declare function createReport(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function getReportsByVendor(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=reports.controller.d.ts.map