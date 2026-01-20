import { adminRepository } from './admin.repository';
import { CreateQuestionInput, CreateQuestionResponse, UpdateQuestionInput, UpdateQuestionResponse } from './admin.types';

export const adminService = {
  async createQuestion(input: CreateQuestionInput): Promise<CreateQuestionResponse> {
    const question = await adminRepository.createQuestion(input);
    return {
      questionId: question.id,
    };
  },

  async getCategories() {
    return adminRepository.getCategories();
  },

  async getQuestionsByCategory(category: string) {
    return adminRepository.getQuestionsByCategory(category);
  },

  async getQuestionById(questionId: string) {
    return adminRepository.getQuestionById(questionId);
  },

  async updateQuestion(questionId: string, input: Omit<UpdateQuestionInput, 'questionId'>): Promise<UpdateQuestionResponse> {
    await adminRepository.updateQuestion(questionId, input);
    return {
      questionId,
    };
  },

  async renameCategory(oldCategoryName: string, newCategoryName: string) {
    return adminRepository.renameCategory(oldCategoryName, newCategoryName);
  },

  async deleteCategory(categoryName: string) {
    return adminRepository.deleteCategory(categoryName);
  },

  async deleteQuestion(questionId: string) {
    return adminRepository.deleteQuestion(questionId);
  },
};
