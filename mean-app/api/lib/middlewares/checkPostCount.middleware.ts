import { RequestHandler, Request, Response, NextFunction } from 'express';
import { config } from '../config';

export const checkPostCount: RequestHandler = (req: Request, res: Response, next: NextFunction) => {
  const { num } = req.params;

  if (num) {
    const parsedValue = parseInt(num, 10);

    if (!isFinite(parsedValue) || isNaN(parsedValue) || parsedValue >= config.supportedPostCount || parsedValue < 1)
      return res.status(400).send("Niepoprawna wartość!");
  }
  else return res.status(400).send("Brak wartości!");
  
  next();
};
