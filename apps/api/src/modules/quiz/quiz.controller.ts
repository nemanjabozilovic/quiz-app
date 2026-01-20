import { Response } from 'express';
import { AuthRequest } from '../../middleware/auth';
import { quizService } from './quiz.service';
import { startQuizSchema, submitAnswerSchema } from './quiz.schemas';
import { BadRequestError } from '../../shared/errors';

export const quizController = {
  async start(req: AuthRequest, res: Response) {
    if (!req.userId) {
      throw new BadRequestError('User not authenticated');
    }

    const validated = startQuizSchema.parse(req.body);
    const result = await quizService.startQuiz(req.userId, validated);
    res.status(201).json(result);
  },

  async getQuestion(req: AuthRequest, res: Response) {
    if (!req.userId) {
      throw new BadRequestError('User not authenticated');
    }

    const attemptId = req.params.attemptId;
    const position = parseInt(req.query.position as string, 10);

    if (isNaN(position) || position < 1) {
      throw new BadRequestError('Invalid position parameter');
    }

    const result = await quizService.getQuestion(req.userId, attemptId, position);
    res.json(result);
  },

  async submitAnswer(req: AuthRequest, res: Response) {
    if (!req.userId) {
      throw new BadRequestError('User not authenticated');
    }

    const attemptId = req.params.attemptId;
    const validated = submitAnswerSchema.parse(req.body);
    const result = await quizService.submitAnswer(req.userId, attemptId, validated);
    res.json(result);
  },

  async finish(req: AuthRequest, res: Response) {
    if (!req.userId) {
      throw new BadRequestError('User not authenticated');
    }

    const attemptId = req.params.attemptId;
    const result = await quizService.finishQuiz(req.userId, attemptId);
    res.json(result);
  },

  async getCategories(req: Request, res: Response) {
    const result = await quizService.getCategories();
    res.json(result);
  },
};
