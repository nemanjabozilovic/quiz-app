import { prisma } from '../../infra/prisma/client';
import { CreateQuestionInput } from './admin.types';

export const adminRepository = {
  async createQuestion(input: CreateQuestionInput) {
    return prisma.$transaction(async (tx) => {
      const question = await tx.question.create({
        data: {
          category: input.category,
          difficulty: input.difficulty,
          promptText: input.promptText || null,
          promptImageUrl: input.promptImageUrl || null,
          explanation: input.explanation || null,
        },
      });

      await Promise.all(
        input.options.map((option) =>
          tx.answerOption.create({
            data: {
              questionId: question.id,
              label: option.label,
              optionText: option.text,
              isCorrect: option.isCorrect,
            },
          })
        )
      );

      return question;
    });
  },

  async getCategories() {
    const categories = await prisma.question.findMany({
      select: {
        category: true,
      },
      distinct: ['category'],
      orderBy: {
        category: 'asc',
      },
    });

    const categoriesWithCount = await Promise.all(
      categories.map(async (cat) => {
        const count = await prisma.question.count({
          where: {
            category: cat.category,
          },
        });
        return {
          name: cat.category,
          questionCount: count,
        };
      })
    );

    return categoriesWithCount;
  },

  async getQuestionsByCategory(category: string) {
    return prisma.question.findMany({
      where: {
        category,
      },
      include: {
        answerOptions: {
          orderBy: { label: 'asc' },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  },

  async getQuestionById(questionId: string) {
    return prisma.question.findUnique({
      where: { id: questionId },
      include: {
        answerOptions: {
          orderBy: { label: 'asc' },
        },
      },
    });
  },

  async updateQuestion(questionId: string, input: {
    category?: string;
    difficulty?: number;
    promptText?: string | null;
    promptImageUrl?: string | null;
    explanation?: string | null;
    options?: Array<{
      label: string;
      text: string;
      isCorrect: boolean;
    }>;
  }) {
    return prisma.$transaction(async (tx) => {
      const updateData: any = {};
      if (input.category !== undefined) updateData.category = input.category;
      if (input.difficulty !== undefined) updateData.difficulty = input.difficulty;
      if (input.promptText !== undefined) updateData.promptText = input.promptText;
      if (input.promptImageUrl !== undefined) updateData.promptImageUrl = input.promptImageUrl;
      if (input.explanation !== undefined) updateData.explanation = input.explanation;

      if (Object.keys(updateData).length > 0) {
        await tx.question.update({
          where: { id: questionId },
          data: updateData,
        });
      }

      if (input.options) {
        await tx.answerOption.deleteMany({
          where: { questionId },
        });

        await Promise.all(
          input.options.map((option) =>
            tx.answerOption.create({
              data: {
                questionId,
                label: option.label,
                optionText: option.text,
                isCorrect: option.isCorrect,
              },
            })
          )
        );
      }

      return { id: questionId };
    });
  },

  async renameCategory(oldCategoryName: string, newCategoryName: string) {
    return prisma.$transaction(async (tx) => {
      const result = await tx.question.updateMany({
        where: {
          category: oldCategoryName,
        },
        data: {
          category: newCategoryName,
        },
      });

      return {
        updatedCount: result.count,
        oldCategoryName,
        newCategoryName,
      };
    });
  },

  async deleteCategory(categoryName: string) {
    return prisma.$transaction(async (tx) => {
      const questions = await tx.question.findMany({
        where: { category: categoryName },
        select: { id: true },
      });

      const questionIds = questions.map((q) => q.id);

      await tx.answerOption.deleteMany({
        where: {
          questionId: { in: questionIds },
        },
      });

      await tx.quizAnswer.deleteMany({
        where: {
          questionId: { in: questionIds },
        },
      });

      await tx.quizAttemptQuestion.deleteMany({
        where: {
          questionId: { in: questionIds },
        },
      });

      const result = await tx.question.deleteMany({
        where: {
          category: categoryName,
        },
      });

      return {
        deletedCount: result.count,
        categoryName,
      };
    });
  },

  async deleteQuestion(questionId: string) {
    return prisma.$transaction(async (tx) => {
      await tx.answerOption.deleteMany({
        where: { questionId },
      });

      await tx.quizAnswer.deleteMany({
        where: { questionId },
      });

      await tx.quizAttemptQuestion.deleteMany({
        where: { questionId },
      });

      await tx.question.delete({
        where: { id: questionId },
      });

      return { questionId };
    });
  },
};
