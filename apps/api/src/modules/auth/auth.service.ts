import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { authRepository } from './auth.repository';
import { RegisterInput, LoginInput, AuthResponse, LoginResponse } from './auth.types';
import { ConflictError, UnauthorizedError } from '../../shared/errors';
import { env } from '../../config/env';

const SALT_ROUNDS = 10;

export const authService = {
  async register(input: RegisterInput): Promise<AuthResponse> {
    const existingUser = await authRepository.findByUsername(input.username);
    if (existingUser) {
      throw new ConflictError('Username already exists');
    }

    if (input.email) {
      const existingEmail = await authRepository.findByEmail(input.email);
      if (existingEmail) {
        throw new ConflictError('Email already exists');
      }
    }

    const passwordHash = await bcrypt.hash(input.password, SALT_ROUNDS);

    const user = await authRepository.create({
      username: input.username,
      email: input.email,
      passwordHash,
    });

    return {
      id: user.id,
      username: user.username,
      role: user.role,
    };
  },

  async login(input: LoginInput): Promise<LoginResponse> {
    const user = await authRepository.findByUsername(input.username);
    if (!user) {
      throw new UnauthorizedError('Invalid credentials');
    }

    const isValid = await bcrypt.compare(input.password, user.passwordHash);
    if (!isValid) {
      throw new UnauthorizedError('Invalid credentials');
    }

    await authRepository.updateLastLogin(user.id);

    const token = jwt.sign(
      { userId: user.id, username: user.username, role: user.role },
      env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    return {
      token,
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    };
  },

  async getUserById(userId: string): Promise<AuthResponse | null> {
    const user = await authRepository.findById(userId);
    if (!user) {
      return null;
    }
    return {
      id: user.id,
      username: user.username,
      role: user.role,
    };
  },
};
