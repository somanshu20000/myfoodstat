import { Response } from 'express';
export declare function success<T>(res: Response, data: T, statusCode?: number): Response<any, Record<string, any>>;
export declare function created<T>(res: Response, data: T): Response<any, Record<string, any>>;
export declare function error(res: Response, message: string, statusCode?: number, details?: unknown): Response<any, Record<string, any>>;
export declare function notFound(res: Response, resource?: string): Response<any, Record<string, any>>;
export declare function unauthorized(res: Response, message?: string): Response<any, Record<string, any>>;
export declare function forbidden(res: Response, message?: string): Response<any, Record<string, any>>;
export declare function serverError(res: Response, err: unknown): Response<any, Record<string, any>>;
//# sourceMappingURL=response.d.ts.map