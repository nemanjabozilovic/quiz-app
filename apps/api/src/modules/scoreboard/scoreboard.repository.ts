import { prisma } from '../../infra/prisma/client';

export const scoreboardRepository = {
  async getTopScores(limit: number = 50) {
    return prisma.quizAttempt.findMany({
      where: {
        status: 'FINISHED',
      },
      include: {
        user: {
          select: {
            username: true,
          },
        },
      },
      orderBy: [
        { score: 'desc' },
        { finishedAt: 'desc' },
      ],
      take: limit,
    });
  },
};
