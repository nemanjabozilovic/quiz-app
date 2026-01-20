import { http } from '@/lib/http';
import { ScoreboardResponse } from './types';

export const scoreboardApi = {
  async getScoreboard(limit: number = 50): Promise<ScoreboardResponse> {
    return http<ScoreboardResponse>(`/api/scoreboard?limit=${limit}`);
  },
};
