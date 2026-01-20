import { quizRepository } from './quiz.repository';
import {
  StartQuizInput,
  StartQuizResponse,
  QuestionResponse,
  SubmitAnswerInput,
  SubmitAnswerResponse,
  FinishQuizResponse,
} from './quiz.types';
import { BadRequestError, NotFoundError, UnauthorizedError } from '../../shared/errors';

const TOTAL_QUESTIONS = 10;

export const quizService = {
  async startQuiz(userId: string, input: StartQuizInput): Promise<StartQuizResponse> {
    const questions = await quizRepository.findActiveQuestions(input.category);

    if (questions.length < TOTAL_QUESTIONS) {
      throw new BadRequestError(
        `Not enough questions available. Need ${TOTAL_QUESTIONS}, found ${questions.length}`
      );
    }

    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    const selectedQuestions = shuffled.slice(0, TOTAL_QUESTIONS);

    const attempt = await quizRepository.createAttempt({
      userId,
      category: input.category,
    });

    await quizRepository.createAttemptQuestions(
      attempt.id,
      selectedQuestions.map((question, index) => ({
        questionId: question.id,
        position: index + 1,
      }))
    );

    return {
      attemptId: attempt.id,
      totalQuestions: TOTAL_QUESTIONS,
    };
  },

  async getQuestion(
    userId: string,
    attemptId: string,
    position: number
  ): Promise<QuestionResponse> {
    const result = await quizRepository.findQuestionByPosition(attemptId, position);

    if (!result) {
      throw new NotFoundError('Question not found');
    }

    if (result.attempt.userId !== userId) {
      throw new UnauthorizedError('Attempt does not belong to user');
    }

    if (result.attempt.status !== 'IN_PROGRESS') {
      throw new BadRequestError('Attempt is not in progress');
    }

    const question = result.question;

    return {
      attemptId,
      position,
      question: {
        id: question.id,
        promptText: question.promptText,
        promptImageUrl: question.promptImageUrl,
        category: question.category,
      },
      options: question.answerOptions.map((opt) => ({
        id: opt.id,
        label: opt.label,
        text: opt.optionText,
      })),
      alreadyAnswered: result.alreadyAnswered,
    };
  },

  async submitAnswer(
    userId: string,
    attemptId: string,
    input: SubmitAnswerInput
  ): Promise<SubmitAnswerResponse> {
    try {
      const result = await quizRepository.submitAnswerInTransaction(
        attemptId,
        input.questionId,
        input.selectedOptionId,
        userId
      );

      const nextPosition = await quizRepository.getNextPosition(attemptId);

      return {
        correct: result.correct,
        correctCount: result.correctCount,
        score: result.score,
        nextPosition,
        correctOptionId: result.correctOptionId,
        explanation: result.explanation,
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      if (errorMessage.includes('not found')) {
        throw new NotFoundError(errorMessage);
      }
      if (errorMessage.includes('does not belong')) {
        throw new UnauthorizedError(errorMessage);
      }
      if (errorMessage.includes('already answered')) {
        throw new BadRequestError(errorMessage);
      }
      if (errorMessage.includes('Invalid option')) {
        throw new BadRequestError(errorMessage);
      }
      throw error;
    }
  },

  async getCategories() {
    return quizRepository.getCategories();
  },

  async finishQuiz(userId: string, attemptId: string): Promise<FinishQuizResponse> {
    try {
      const attempt = await quizRepository.finishAttempt(attemptId, userId);

      return {
        attemptId: attempt.id,
        status: attempt.status,
        correctCount: attempt.correctCount,
        score: attempt.score,
        totalQuestions: attempt.totalQuestions,
        finishedAt: attempt.finishedAt!.toISOString(),
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      if (errorMessage.includes('not found')) {
        throw new NotFoundError(errorMessage);
      }
      if (errorMessage.includes('does not belong')) {
        throw new UnauthorizedError(errorMessage);
      }
      if (errorMessage.includes('already finished')) {
        throw new BadRequestError(errorMessage);
      }
      throw error;
    }
  },
};
