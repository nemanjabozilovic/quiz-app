import { Response, NextFunction } from 'express';
import { ForbiddenError } from '../shared/errors';
import { AuthRequest } from './auth';

export const adminMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  if (!req.role || req.role !== 'ADMIN') {
    throw new ForbiddenError('Admin access required');
  }
  next();
};
