import { Response } from 'express';

export function success<T>(res: Response, data: T, statusCode = 200) {
  return res.status(statusCode).json({ success: true, data });
}

export function created<T>(res: Response, data: T) {
  return success(res, data, 201);
}

export function error(res: Response, message: string, statusCode = 400, details?: unknown) {
  return res.status(statusCode).json({ success: false, error: message, details });
}

export function notFound(res: Response, resource = 'Resource') {
  return error(res, `${resource} not found`, 404);
}

export function unauthorized(res: Response, message = 'Unauthorized') {
  return error(res, message, 401);
}

export function forbidden(res: Response, message = 'Forbidden') {
  return error(res, message, 403);
}

export function serverError(res: Response, err: unknown) {
  console.error('[Server Error]', err);
  return error(res, 'Internal server error', 500);
}
