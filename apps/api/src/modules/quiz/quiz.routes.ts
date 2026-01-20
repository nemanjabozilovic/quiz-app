import { Router } from 'express';
import { authMiddleware } from '../../middleware/auth';
import { asyncHandler } from '../../middleware/asyncHandler';
import { quizController } from './quiz.controller';

export const quizRoutes = Router();

quizRoutes.get('/categories', asyncHandler(quizController.getCategories));
quizRoutes.post('/start', authMiddleware, asyncHandler(quizController.start));
quizRoutes.get('/:attemptId/question', authMiddleware, asyncHandler(quizController.getQuestion));
quizRoutes.post('/:attemptId/answer', authMiddleware, asyncHandler(quizController.submitAnswer));
quizRoutes.post('/:attemptId/finish', authMiddleware, asyncHandler(quizController.finish));
