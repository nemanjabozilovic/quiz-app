export interface ScoreboardItem {
  username: string;
  score: number;
  correctCount: number;
  playedAt: string;
}

export interface ScoreboardResponse {
  items: ScoreboardItem[];
}
