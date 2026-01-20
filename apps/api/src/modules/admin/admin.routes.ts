import { Router } from 'express';
import { authMiddleware } from '../../middleware/auth';
import { adminMiddleware } from '../../middleware/admin';
import { asyncHandler } from '../../middleware/asyncHandler';
import { adminController } from './admin.controller';

export const adminRoutes = Router();

adminRoutes.get('/categories', authMiddleware, adminMiddleware, asyncHandler(adminController.getCategories));
adminRoutes.get('/categories/:category/questions', authMiddleware, adminMiddleware, asyncHandler(adminController.getQuestionsByCategory));
adminRoutes.put('/categories/:categoryName/rename', authMiddleware, adminMiddleware, asyncHandler(adminController.renameCategory));
adminRoutes.delete('/categories/:categoryName', authMiddleware, adminMiddleware, asyncHandler(adminController.deleteCategory));
adminRoutes.get('/questions/:questionId', authMiddleware, adminMiddleware, asyncHandler(adminController.getQuestionById));
adminRoutes.post('/questions', authMiddleware, adminMiddleware, asyncHandler(adminController.createQuestion));
adminRoutes.put('/questions/:questionId', authMiddleware, adminMiddleware, asyncHandler(adminController.updateQuestion));
adminRoutes.delete('/questions/:questionId', authMiddleware, adminMiddleware, asyncHandler(adminController.deleteQuestion));