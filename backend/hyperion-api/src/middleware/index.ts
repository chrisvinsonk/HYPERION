import { Request, Response, NextFunction } from 'express';

export interface AppError extends Error {
  statusCode?: number;
}

export const requestId = (req: Request, res: Response, next: NextFunction) => {
  const id =
    (req.headers['x-request-id'] as string) ||
    crypto.randomUUID();
  res.setHeader('X-Request-Id', id);
  (req as any).id = id;
  next();
};

export const errorHandler = (
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';

  // eslint-disable-next-line no-console
  console.error(JSON.stringify({
    level: 'error',
    message: err.message,
    stack: err.stack,
    requestId: res.getHeader('X-Request-Id'),
    statusCode,
  }));

  res.status(statusCode).json({
    error: {
      code: statusCode >= 500 ? 'INTERNAL_ERROR' : 'REQUEST_ERROR',
      message,
      requestId: res.getHeader('X-Request-Id'),
    },
  });
};
