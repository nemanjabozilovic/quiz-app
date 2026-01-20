import { Request, Response } from 'express';
import { adminService } from './admin.service';
import { createQuestionSchema, updateQuestionSchema } from './admin.schemas';
import { UpdateQuestionInput } from './admin.types';

export const adminController = {
  async createQuestion(req: Request, res: Response) {
    const validated = createQuestionSchema.parse(req.body);
    const result = await adminService.createQuestion(validated);
    res.status(201).json(result);
  },

  async getCategories(req: Request, res: Response) {
    const result = await adminService.getCategories();
    res.json(result);
  },

  async getQuestionsByCategory(req: Request, res: Response) {
    const category = req.params.category;
    const result = await adminService.getQuestionsByCategory(category);
    res.json(result);
  },

  async getQuestionById(req: Request, res: Response) {
    const questionId = req.params.questionId;
    const result = await adminService.getQuestionById(questionId);
    if (!result) {
      return res.status(404).json({ error: { message: 'Question not found', code: 'NOT_FOUND' } });
    }
    res.json(result);
  },

  async updateQuestion(req: Request, res: Response) {
    const questionId = req.params.questionId;
    const validated = updateQuestionSchema.parse({ ...req.body, questionId });
    const { questionId: _, ...updateData } = validated;
    const result = await adminService.updateQuestion(questionId, updateData as Omit<UpdateQuestionInput, 'questionId'>);
    res.json(result);
  },

  async renameCategory(req: Request, res: Response) {
    const categoryName = decodeURIComponent(req.params.categoryName);
    const { newCategoryName } = req.body;
    
    if (!newCategoryName || typeof newCategoryName !== 'string' || newCategoryName.trim().length === 0) {
      return res.status(400).json({ error: { message: 'New category name is required', code: 'BAD_REQUEST' } });
    }

    if (newCategoryName === categoryName) {
      return res.status(400).json({ error: { message: 'New category name must be different', code: 'BAD_REQUEST' } });
    }

    const result = await adminService.renameCategory(categoryName, newCategoryName.trim());
    res.json(result);
  },

  async deleteCategory(req: Request, res: Response) {
    const categoryName = decodeURIComponent(req.params.categoryName);
    const result = await adminService.deleteCategory(categoryName);
    res.json(result);
  },

  async deleteQuestion(req: Request, res: Response) {
    const questionId = req.params.questionId;
    await adminService.deleteQuestion(questionId);
    res.json({ message: 'Question deleted successfully', questionId });
  },
};
