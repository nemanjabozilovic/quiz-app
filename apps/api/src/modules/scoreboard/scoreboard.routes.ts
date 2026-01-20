import { Router } from 'express';
import { scoreboardController } from './scoreboard.controller';
import { asyncHandler } from '../../middleware/asyncHandler';

export const scoreboardRoutes = Router();

scoreboardRoutes.get('/', asyncHandler(scoreboardController.getScoreboard));
