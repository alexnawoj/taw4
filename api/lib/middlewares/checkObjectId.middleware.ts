import { RequestHandler, Request, Response, NextFunction } from 'express';
import { isObjectIdOrHexString } from 'mongoose';

export const checkObjectId: RequestHandler = (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;

  if (!isObjectIdOrHexString(id)) {
    return res.status(400).json({ error: 'Niepoprawny identyfikator!'});
  }
  next();
}
