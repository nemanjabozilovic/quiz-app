import { scoreboardRepository } from './scoreboard.repository';
import { ScoreboardResponse } from './scoreboard.types';

export const scoreboardService = {
  async getScoreboard(limit: number = 50): Promise<ScoreboardResponse> {
    const attempts = await scoreboardRepository.getTopScores(limit);

    const items = attempts.map((attempt) => ({
      username: attempt.user.username,
      score: attempt.score,
      correctCount: attempt.correctCount,
      playedAt: attempt.finishedAt!.toISOString(),
    }));

    return { items };
  },
};
