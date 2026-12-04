import { ErrorRequestHandler, Request, Response, NextFunction } from 'express';

export const errorHandler: ErrorRequestHandler = (error: any, req: Request, res: Response, next: NextFunction) => {
  console.error(`[${new Date().toISOString()}] ${req.method} ${req.url}: `, error.message);

  const status = error.status || 500;

  res.status(status).json({
    error: status === 500 ? "Wewnętrzny błąd serwera." : error.message
  });
};
