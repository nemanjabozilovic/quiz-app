import { z } from 'zod';

export const createQuestionSchema = z.object({
  category: z.string().min(1).max(50),
  difficulty: z.number().int().min(1).max(5),
  promptText: z.string().optional(),
  promptImageUrl: z.string().url().optional(),
  explanation: z.string().optional(),
  options: z
    .array(
      z.object({
        label: z.string().length(1).regex(/^[A-D]$/),
        text: z.string().min(1),
        isCorrect: z.boolean(),
      })
    )
    .length(4),
}).refine(
  (data) => data.promptText || data.promptImageUrl,
  {
    message: 'Either promptText or promptImageUrl must be provided',
    path: ['promptText'],
  }
).refine(
  (data) => data.options.filter((opt) => opt.isCorrect).length === 1,
  {
    message: 'Exactly one option must be correct',
    path: ['options'],
  }
);

export type CreateQuestionInput = z.infer<typeof createQuestionSchema>;

export const updateQuestionSchema = z.object({
  questionId: z.string().uuid(),
  category: z.string().min(1).max(50).optional(),
  difficulty: z.number().int().min(1).max(5).optional(),
  promptText: z.string().optional().nullable(),
  promptImageUrl: z.string().url().optional().nullable(),
  explanation: z.string().optional().nullable(),
  options: z
    .array(
      z.object({
        label: z.string().length(1).regex(/^[A-D]$/),
        text: z.string().min(1),
        isCorrect: z.boolean(),
      })
    )
    .length(4)
    .optional(),
}).refine(
  (data) => {
    if (data.options) {
      return data.options.filter((opt) => opt.isCorrect).length === 1;
    }
    return true;
  },
  {
    message: 'Exactly one option must be correct',
    path: ['options'],
  }
).refine(
  (data) => {
    if (data.promptText !== undefined || data.promptImageUrl !== undefined) {
      return data.promptText || data.promptImageUrl;
    }
    return true;
  },
  {
    message: 'Either promptText or promptImageUrl must be provided',
    path: ['promptText'],
  }
);

export type UpdateQuestionInput = z.infer<typeof updateQuestionSchema>;