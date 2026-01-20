import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { adminApi } from './api';
import { CreateQuestionInput, UpdateQuestionInput } from './types';

export function useCreateQuestion() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateQuestionInput) => adminApi.createQuestion(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'categories'] });
    },
  });
}

export function useGetAdminCategories() {
  return useQuery({
    queryKey: ['admin', 'categories'],
    queryFn: () => adminApi.getCategories(),
  });
}

export function useGetQuestionsByCategory(category: string) {
  return useQuery({
    queryKey: ['admin', 'categories', category, 'questions'],
    queryFn: () => adminApi.getQuestionsByCategory(category),
    enabled: !!category,
  });
}

export function useGetQuestionById(questionId: string) {
  return useQuery({
    queryKey: ['admin', 'questions', questionId],
    queryFn: () => adminApi.getQuestionById(questionId),
    enabled: !!questionId,
  });
}

export function useUpdateQuestion() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ questionId, input }: { questionId: string; input: UpdateQuestionInput }) =>
      adminApi.updateQuestion(questionId, input),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'questions', variables.questionId] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'categories'] });
    },
  });
}

export function useRenameCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ categoryName, newCategoryName }: { categoryName: string; newCategoryName: string }) =>
      adminApi.renameCategory(categoryName, newCategoryName),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'categories'] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'categories', variables.categoryName, 'questions'] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'categories', variables.newCategoryName, 'questions'] });
      queryClient.invalidateQueries({ queryKey: ['quiz', 'categories'] });
    },
  });
}

export function useDeleteCategory() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (categoryName: string) => adminApi.deleteCategory(categoryName),
    onSuccess: (_, categoryName) => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'categories'] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'categories', categoryName] });
      queryClient.invalidateQueries({ queryKey: ['quiz', 'categories'] });
    },
  });
}

export function useDeleteQuestion() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (questionId: string) => adminApi.deleteQuestion(questionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'questions'] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'categories'] });
      queryClient.invalidateQueries({ queryKey: ['admin', 'categories'] });
      queryClient.invalidateQueries({ queryKey: ['quiz', 'categories'] });
    },
  });
}
