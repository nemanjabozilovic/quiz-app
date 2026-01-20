export interface StartQuizInput {
  category?: string;
}

export interface StartQuizResponse {
  attemptId: string;
  totalQuestions: number;
}

export interface QuestionResponse {
  attemptId: string;
  position: number;
  question: {
    id: string;
    promptText: string | null;
    promptImageUrl: string | null;
    category: string;
  };
  options: Array<{
    id: string;
    label: string;
    text: string;
  }>;
  alreadyAnswered: boolean;
}

export interface SubmitAnswerInput {
  questionId: string;
  selectedOptionId: string;
}

export interface SubmitAnswerResponse {
  correct: boolean;
  correctCount: number;
  score: number;
  nextPosition: number | null;
  correctOptionId: string | null;
  explanation: string | null;
}

export interface FinishQuizResponse {
  attemptId: string;
  status: string;
  correctCount: number;
  score: number;
  totalQuestions: number;
  finishedAt: string;
}

export interface Category {
  name: string;
  questionCount: number;
}