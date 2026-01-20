export interface CreateQuestionInput {
  category: string;
  difficulty: number;
  promptText?: string;
  promptImageUrl?: string;
  explanation?: string;
  options: Array<{
    label: string;
    text: string;
    isCorrect: boolean;
  }>;
}

export interface CreateQuestionResponse {
  questionId: string;
}

export interface UpdateQuestionInput {
  questionId: string;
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
}

export interface UpdateQuestionResponse {
  questionId: string;
}