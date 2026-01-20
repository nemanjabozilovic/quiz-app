import { z } from 'zod';

export const startQuizSchema = z.object({
  category: z.string().optional(),
});

export const submitAnswerSchema = z.object({
  questionId: z.string().uuid(),
  selectedOptionId: z.string().uuid(),
});

export type StartQuizInput = z.infer<typeof startQuizSchema>;
export type SubmitAnswerInput = z.infer<typeof submitAnswerSchema>;
