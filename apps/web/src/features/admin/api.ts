import { http } from '@/lib/http';
import { CreateQuestionInput, CreateQuestionResponse, UpdateQuestionInput, UpdateQuestionResponse, Category, Question } from './types';

export const adminApi = {
  async createQuestion(input: CreateQuestionInput): Promise<CreateQuestionResponse> {
    return http<CreateQuestionResponse>('/api/admin/questions', {
      method: 'POST',
      body: JSON.stringify(input),
    });
  },

  async getCategories(): Promise<Category[]> {
    return http<Category[]>('/api/admin/categories');
  },

  async getQuestionsByCategory(category: string): Promise<Question[]> {
    return http<Question[]>(`/api/admin/categories/${encodeURIComponent(category)}/questions`);
  },

  async getQuestionById(questionId: string): Promise<Question> {
    return http<Question>(`/api/admin/questions/${questionId}`);
  },

  async updateQuestion(questionId: string, input: UpdateQuestionInput): Promise<UpdateQuestionResponse> {
    return http<UpdateQuestionResponse>(`/api/admin/questions/${questionId}`, {
      method: 'PUT',
      body: JSON.stringify(input),
    });
  },

  async renameCategory(categoryName: string, newCategoryName: string): Promise<{ updatedCount: number; oldCategoryName: string; newCategoryName: string }> {
    return http<{ updatedCount: number; oldCategoryName: string; newCategoryName: string }>(
      `/api/admin/categories/${encodeURIComponent(categoryName)}/rename`,
      {
        method: 'PUT',
        body: JSON.stringify({ newCategoryName }),
      }
    );
  },

  async deleteCategory(categoryName: string): Promise<{ deletedCount: number; categoryName: string }> {
    return http<{ deletedCount: number; categoryName: string }>(
      `/api/admin/categories/${encodeURIComponent(categoryName)}`,
      {
        method: 'DELETE',
      }
    );
  },

  async deleteQuestion(questionId: string): Promise<{ message: string; questionId: string }> {
    return http<{ message: string; questionId: string }>(
      `/api/admin/questions/${questionId}`,
      {
        method: 'DELETE',
      }
    );
  },
};
