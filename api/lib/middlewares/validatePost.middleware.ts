import { RequestHandler, Request, Response, NextFunction } from 'express';

export const validatePost: RequestHandler = (req: Request, res: Response, next: NextFunction) => {
  const { title, text, image } = req.body;
  const errors: string[] = [];

  if ('title' in req.body && (typeof title !== 'string' || title.trim().length < 3))
      errors.push('Pole title musi być ciągiem znaków (min. 3 znaki).');
  
  if ('text' in req.body && (typeof text !== 'string' || text.trim().length === 0))
       errors.push('Pole text nie może być puste.');

  if ('image' in req.body && (typeof image !== 'string' || !/^https?:\/\/.+/.test(image)))
      errors.push('Pole image musi być poprawnym adresem URL.');

  if (errors.length > 0)
    return res.status(400).json({ errors });

  next();
}