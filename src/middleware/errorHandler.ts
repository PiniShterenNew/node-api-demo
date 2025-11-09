import { Request, Response, NextFunction } from 'express';

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  const status = res.statusCode >= 400 ? res.statusCode : 500;
  const message =
    err instanceof Error
      ? err.message
      : typeof err === 'string'
      ? err
      : 'Internal server error';

  console.error(message);

  res.status(status).json({
    error: message || 'Internal server error',
  });
};

