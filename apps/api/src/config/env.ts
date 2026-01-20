import { z } from 'zod';

const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  PORT: z.string().default('5726'),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  JWT_SECRET: z.string().default('your-secret-key-change-in-production'),
  FRONTEND_URL: z.string().optional(),
});

export const env = envSchema.parse(process.env);

