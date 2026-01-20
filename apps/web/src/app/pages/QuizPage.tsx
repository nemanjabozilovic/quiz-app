import { useState, useEffect, useRef } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { useGetQuestion, useSubmitAnswer, useFinishQuiz } from '@/features/quiz/hooks';
import { SubmitAnswerResponse } from '@/features/quiz/types';
import { QuestionCard } from '@/components/quiz/QuestionCard';
import { QuizProgress } from '@/components/quiz/QuizProgress';
import { Button } from '@/components/ui/button';

export function QuizPage() {
  const { attemptId } = useParams<{ attemptId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const position = parseInt(searchParams.get('position') || '1', 10);
  const [totalQuestions, setTotalQuestions] = useState<number | null>(null);
  const [answerResult, setAnswerResult] = useState<SubmitAnswerResponse | null>(null);
  const hasAutoFinishedRef = useRef(false);

  const { data: question, isLoading: isLoadingQuestion } = useGetQuestion(attemptId || null, position);
  const submitAnswer = useSubmitAnswer(attemptId || null);
  const finishQuiz = useFinishQuiz(attemptId || null);

  useEffect(() => {
    if (question && !totalQuestions) {
      const stored = localStorage.getItem(`quiz_${attemptId}_total`);
      if (stored) {
        setTotalQuestions(parseInt(stored, 10));
      }
    }
  }, [question, attemptId, totalQuestions]);

  useEffect(() => {
    setAnswerResult(null);
    hasAutoFinishedRef.current = false;
  }, [position, attemptId]);

  useEffect(() => {
    if (answerResult && answerResult.nextPosition === null && attemptId && !hasAutoFinishedRef.current) {
      hasAutoFinishedRef.current = true;
      finishQuiz.mutateAsync().then((results) => {
        navigate(`/quiz/results/${attemptId}`, { state: { results } });
      }).catch((error) => {
        console.error('Failed to finish quiz:', error);
        hasAutoFinishedRef.current = false;
      });
    }
  }, [answerResult, attemptId, finishQuiz, navigate]);

  const handleSubmitAnswer = async (selectedOptionId: string) => {
    if (!question) return;

    try {
      const response = await submitAnswer.mutateAsync({
        questionId: question.question.id,
        selectedOptionId,
      });

      setAnswerResult(response);
    } catch (error) {
      console.error('Failed to submit answer:', error);
    }
  };

  const handleNextQuestion = () => {
    if (!answerResult) return;

    if (answerResult.nextPosition !== null) {
      navigate(`/quiz/${attemptId}?position=${answerResult.nextPosition}`);
    }
  };

  const handleFinish = async () => {
    if (!attemptId) return;
    try {
      const results = await finishQuiz.mutateAsync();
      navigate(`/quiz/results/${attemptId}`, { state: { results } });
    } catch (error) {
      console.error('Failed to finish quiz:', error);
    }
  };

  if (isLoadingQuestion) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-xl">Loading question...</div>
        </div>
      </div>
    );
  }

  if (!question) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-xl text-red-600">Question not found</div>
          <Button onClick={() => navigate('/quiz/start')} className="mt-4">
            Back to Start
          </Button>
        </div>
      </div>
    );
  }

  const total = totalQuestions || 10;

  return (
    <div className="min-h-screen bg-gray-50 py-4 flex items-center justify-center">
      <div className="container mx-auto px-4 max-w-2xl w-full">
        <div className="mb-3">
          <QuizProgress current={position} total={total} />
        </div>

        <QuestionCard
          question={question}
          onSubmit={handleSubmitAnswer}
          isLoading={submitAnswer.isPending || finishQuiz.isPending}
          answerResult={answerResult}
          onNextQuestion={handleNextQuestion}
        />

        <div className="mt-3 text-center">
          <Button
            onClick={handleFinish}
            variant="outline"
            disabled={finishQuiz.isPending}
            className="text-sm py-1.5 px-4"
          >
            Finish Quiz
          </Button>
          <p className="text-xs text-gray-500 mt-1">
            You can finish the quiz at any time. Unanswered questions will be counted as incorrect.
          </p>
        </div>
      </div>
    </div>
  );
}
