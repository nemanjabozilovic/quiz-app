import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { quizApi } from './api';
import {
  StartQuizInput,
  SubmitAnswerInput,
} from './types';

export function useStartQuiz() {
  return useMutation({
    mutationFn: (input: StartQuizInput) => quizApi.startQuiz(input),
  });
}

export function useGetQuestion(attemptId: string | null, position: number) {
  return useQuery({
    queryKey: ['quiz', attemptId, 'question', position],
    queryFn: () => quizApi.getQuestion(attemptId!, position),
    enabled: !!attemptId,
  });
}

export function useSubmitAnswer(attemptId: string | null) {
  return useMutation({
    mutationFn: (input: SubmitAnswerInput) => quizApi.submitAnswer(attemptId!, input),
  });
}

export function useFinishQuiz(attemptId: string | null) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => {
      if (!attemptId) {
        throw new Error('Attempt ID is required');
      }
      return quizApi.finishQuiz(attemptId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['scoreboard'] });
      queryClient.refetchQueries({ queryKey: ['scoreboard'] });
    },
  });
}

export function useGetCategories() {
  return useQuery({
    queryKey: ['quiz', 'categories'],
    queryFn: () => quizApi.getCategories(),
  });
}
