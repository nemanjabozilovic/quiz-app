import { useLocation, Navigate } from 'react-router-dom';
import { FinishQuizResponse } from '@/features/quiz/types';
import { QuizResults } from '@/components/quiz/QuizResults';

export function QuizResultsPage() {
  const location = useLocation();
  const results = location.state?.results as FinishQuizResponse | undefined;

  if (!results) {
    return <Navigate to="/quiz/start" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <QuizResults results={results} />
    </div>
  );
}
