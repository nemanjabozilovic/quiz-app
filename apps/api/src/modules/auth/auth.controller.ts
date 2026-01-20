import { Request, Response } from 'express';
import { authService } from './auth.service';
import { registerSchema, loginSchema } from './auth.schemas';
import { BadRequestError } from '../../shared/errors';

export const authController = {
  async register(req: Request, res: Response) {
    const validated = registerSchema.parse(req.body);
    const result = await authService.register(validated);
    res.status(201).json(result);
  },

  async login(req: Request, res: Response) {
    const validated = loginSchema.parse(req.body);
    const result = await authService.login(validated);
    res.json(result);
  },

  async me(req: Request, res: Response) {
    const userId = (req as any).userId;
    if (!userId) {
      return res.status(401).json({ error: { message: 'Unauthorized', code: 'UNAUTHORIZED' } });
    }
    
    const user = await authService.getUserById(userId);
    if (!user) {
      return res.status(404).json({ error: { message: 'User not found', code: 'NOT_FOUND' } });
    }
    
    res.json({
      id: user.id,
      username: user.username,
      role: user.role,
    });
  },
};
