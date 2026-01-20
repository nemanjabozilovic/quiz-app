import { http } from '@/lib/http';
import {
  StartQuizInput,
  StartQuizResponse,
  QuestionResponse,
  SubmitAnswerInput,
  SubmitAnswerResponse,
  FinishQuizResponse,
} from './types';

export const quizApi = {
  async startQuiz(input: StartQuizInput): Promise<StartQuizResponse> {
    return http<StartQuizResponse>('/api/quiz/start', {
      method: 'POST',
      body: JSON.stringify(input),
    });
  },

  async getQuestion(attemptId: string, position: number): Promise<QuestionResponse> {
    return http<QuestionResponse>(`/api/quiz/${attemptId}/question?position=${position}`);
  },

  async submitAnswer(attemptId: string, input: SubmitAnswerInput): Promise<SubmitAnswerResponse> {
    return http<SubmitAnswerResponse>(`/api/quiz/${attemptId}/answer`, {
      method: 'POST',
      body: JSON.stringify(input),
    });
  },

  async finishQuiz(attemptId: string): Promise<FinishQuizResponse> {
    return http<FinishQuizResponse>(`/api/quiz/${attemptId}/finish`, {
      method: 'POST',
    });
  },

  async getCategories(): Promise<Array<{ name: string; questionCount: number }>> {
    return http<Array<{ name: string; questionCount: number }>>('/api/quiz/categories');
  },
};
