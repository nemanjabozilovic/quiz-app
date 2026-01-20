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

export interface Category {
  name: string;
  questionCount: number;
}

export interface Question {
  id: string;
  category: string;
  difficulty: number;
  promptText: string | null;
  promptImageUrl: string | null;
  explanation: string | null;
  isActive: boolean;
  createdAt: string;
  answerOptions: Array<{
    id: string;
    label: string;
    optionText: string;
    isCorrect: boolean;
  }>;
}

export interface UpdateQuestionInput {
  category?: string;
  difficulty?: number;
  promptText?: string;
  promptImageUrl?: string;
  explanation?: string;
  options?: Array<{
    label: string;
    text: string;
    isCorrect: boolean;
  }>;
}

export interface UpdateQuestionResponse {
  questionId: string;
}
