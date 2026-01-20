import { prisma } from '../../infra/prisma/client';
import { AppUser } from '@prisma/client';

export const authRepository = {
  async findByUsername(username: string): Promise<AppUser | null> {
    return prisma.appUser.findUnique({
      where: { username },
    });
  },

  async findByEmail(email: string): Promise<AppUser | null> {
    return prisma.appUser.findUnique({
      where: { email },
    });
  },

  async create(data: {
    username: string;
    email?: string;
    passwordHash: string;
    role?: string;
  }): Promise<AppUser> {
    return prisma.appUser.create({
      data: {
        ...data,
        role: data.role || 'USER',
      },
    });
  },

  async updateLastLogin(userId: string): Promise<void> {
    await prisma.appUser.update({
      where: { id: userId },
      data: { lastLoginAt: new Date() },
    });
  },

  async findById(userId: string): Promise<AppUser | null> {
    return prisma.appUser.findUnique({
      where: { id: userId },
    });
  },
};
