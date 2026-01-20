import { useNavigate } from 'react-router-dom';
import { useStartQuiz } from '@/features/quiz/hooks';
import { QuizStartForm } from '@/components/quiz/QuizStartForm';

export function QuizStartPage() {
  const navigate = useNavigate();
  const startQuiz = useStartQuiz();

  const handleStart = async (category?: string) => {
    try {
      const response = await startQuiz.mutateAsync({ category });
      localStorage.setItem(`quiz_${response.attemptId}_total`, response.totalQuestions.toString());
      navigate(`/quiz/${response.attemptId}?position=1`);
    } catch (error) {
      console.error('Failed to start quiz:', error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12">
      <QuizStartForm onSubmit={handleStart} isLoading={startQuiz.isPending} />
    </div>
  );
}
