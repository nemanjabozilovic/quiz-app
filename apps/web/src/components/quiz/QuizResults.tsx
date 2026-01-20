import { FinishQuizResponse } from '@/features/quiz/types';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

interface QuizResultsProps {
  results: FinishQuizResponse;
}

export function QuizResults({ results }: QuizResultsProps) {
  const navigate = useNavigate();

  const totalQuestions = results.totalQuestions || 1;
  const percentage = totalQuestions > 0 ? Math.round((results.correctCount / totalQuestions) * 100) : 0;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <h2 className="text-3xl font-bold mb-6">Quiz Completed!</h2>
        
        <div className="mb-8">
          <div className="text-6xl font-bold text-blue-600 mb-2">
            {results.correctCount}/{totalQuestions}
          </div>
          <div className="text-2xl text-gray-600 mb-4">
            {percentage}% Correct
          </div>
          <div className="text-sm text-gray-500">
            Finished at: {new Date(results.finishedAt).toLocaleString()}
          </div>
        </div>

        <div className="space-y-4">
          <Button
            onClick={() => navigate('/quiz/start')}
            className="w-full"
          >
            Start New Quiz
          </Button>
          <Button
            onClick={() => navigate('/scoreboard')}
            variant="outline"
            className="w-full"
          >
            View Scoreboard
          </Button>
        </div>
      </div>
    </div>
  );
}
