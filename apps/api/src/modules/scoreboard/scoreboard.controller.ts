import { Request, Response } from 'express';
import { scoreboardService } from './scoreboard.service';

export const scoreboardController = {
  async getScoreboard(req: Request, res: Response) {
    const limit = parseInt(req.query.limit as string, 10) || 50;
    const result = await scoreboardService.getScoreboard(limit);
    res.json(result);
  },
};
