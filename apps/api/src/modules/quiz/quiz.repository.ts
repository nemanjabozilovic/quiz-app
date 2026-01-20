import { prisma } from '../../infra/prisma/client';
import { Prisma } from '@prisma/client';

const TOTAL_QUESTIONS = 10;

export const quizRepository = {
  async createAttempt(data: {
    userId: string;
    category?: string;
  }) {
    return prisma.quizAttempt.create({
      data: {
        userId: data.userId,
        category: data.category || null,
        totalQuestions: TOTAL_QUESTIONS,
      },
    });
  },

  async createAttemptQuestions(
    attemptId: string,
    questions: Array<{ questionId: string; position: number }>
  ) {
    return prisma.quizAttemptQuestion.createMany({
      data: questions.map((q) => ({
        attemptId,
        questionId: q.questionId,
        position: q.position,
      })),
    });
  },

  async findActiveQuestions(category?: string) {
    return prisma.question.findMany({
      where: {
        isActive: true,
        ...(category && { category }),
      },
      include: {
        answerOptions: {
          orderBy: { label: 'asc' },
        },
      },
    });
  },

  async getCategories() {
    const categories = await prisma.question.findMany({
      where: {
        isActive: true,
      },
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
            isActive: true,
          },
        });
        return {
          name: cat.category,
          questionCount: count,
        };
      })
    );

    const MIN_QUESTIONS_FOR_QUIZ = 10;
    return categoriesWithCount.filter(cat => cat.questionCount >= MIN_QUESTIONS_FOR_QUIZ);
  },

  async findAttemptById(attemptId: string) {
    return prisma.quizAttempt.findUnique({
      where: { id: attemptId },
      include: {
        questions: {
          include: {
            question: {
              include: {
                answerOptions: {
                  orderBy: { label: 'asc' },
                },
              },
            },
          },
          orderBy: { position: 'asc' },
        },
        answers: {
          include: {
            selectedOption: true,
          },
        },
      },
    });
  },

  async findQuestionByPosition(attemptId: string, position: number) {
    const attempt = await prisma.quizAttempt.findUnique({
      where: { id: attemptId },
      include: {
        questions: {
          where: { position },
          include: {
            question: {
              include: {
                answerOptions: {
                  orderBy: { label: 'asc' },
                },
              },
            },
          },
        },
        answers: {
          where: {
            question: {
              attemptQuestions: {
                some: {
                  attemptId,
                  position,
                },
              },
            },
          },
        },
      },
    });

    if (!attempt || attempt.questions.length === 0) {
      return null;
    }

    return {
      attempt,
      question: attempt.questions[0].question,
      alreadyAnswered: attempt.answers.length > 0,
    };
  },

  async submitAnswerInTransaction(
    attemptId: string,
    questionId: string,
    selectedOptionId: string,
    userId: string
  ) {
    return prisma.$transaction(async (tx) => {
      const attempt = await tx.quizAttempt.findUnique({
        where: { id: attemptId },
      });

      if (!attempt) {
        throw new Error('Attempt not found');
      }

      if (attempt.userId !== userId) {
        throw new Error('Attempt does not belong to user');
      }

      if (attempt.status !== 'IN_PROGRESS') {
        throw new Error('Attempt is not in progress');
      }

      const existingAnswer = await tx.quizAnswer.findUnique({
        where: {
          attemptId_questionId: {
            attemptId,
            questionId,
          },
        },
      });

      if (existingAnswer) {
        throw new Error('Question already answered');
      }

      const option = await tx.answerOption.findUnique({
        where: { id: selectedOptionId },
      });

      if (!option || option.questionId !== questionId) {
        throw new Error('Invalid option for this question');
      }

      const question = await tx.question.findUnique({
        where: { id: questionId },
        select: { explanation: true },
      });

      const correctOption = await tx.answerOption.findFirst({
        where: {
          questionId,
          isCorrect: true,
        },
      });

      const answer = await tx.quizAnswer.create({
        data: {
          attemptId,
          questionId,
          selectedOptionId,
          isCorrect: option.isCorrect,
        },
      });

      let correctCount = attempt.correctCount;
      let score = attempt.score;

      if (option.isCorrect) {
        correctCount += 1;
        score = correctCount * 10;
      }

      await tx.quizAttempt.update({
        where: { id: attemptId },
        data: {
          correctCount,
          score,
        },
      });

      return {
        correct: option.isCorrect,
        correctCount,
        score,
        correctOptionId: correctOption?.id || null,
        explanation: question?.explanation || null,
      };
    });
  },

  async finishAttempt(attemptId: string, userId: string) {
    return prisma.$transaction(async (tx) => {
      const attempt = await tx.quizAttempt.findUnique({
        where: { id: attemptId },
        include: {
          answers: true,
        },
      });

      if (!attempt) {
        throw new Error('Attempt not found');
      }

      if (attempt.userId !== userId) {
        throw new Error('Attempt does not belong to user');
      }

      if (attempt.status === 'FINISHED') {
        throw new Error('Attempt already finished');
      }

      const updated = await tx.quizAttempt.update({
        where: { id: attemptId },
        data: {
          status: 'FINISHED',
          finishedAt: new Date(),
        },
      });

      return updated;
    });
  },

  async getNextPosition(attemptId: string): Promise<number | null> {
    const attempt = await prisma.quizAttempt.findUnique({
      where: { id: attemptId },
      include: {
        answers: true,
        questions: {
          orderBy: { position: 'asc' },
        },
      },
    });

    if (!attempt) {
      return null;
    }

    const answeredPositions = new Set(
      attempt.answers.map((a) => {
        const q = attempt.questions.find((q) => q.questionId === a.questionId);
        return q?.position;
      }).filter((p): p is number => p !== undefined)
    );

    for (const question of attempt.questions) {
      if (!answeredPositions.has(question.position)) {
        return question.position;
      }
    }

    return null;
  },
};
