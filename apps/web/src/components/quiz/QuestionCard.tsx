import { useState } from 'react';
import { QuestionResponse, SubmitAnswerResponse } from '@/features/quiz/types';
import { Button } from '@/components/ui/button';

interface QuestionCardProps {
  question: QuestionResponse;
  onSubmit: (selectedOptionId: string) => void;
  isLoading?: boolean;
  answerResult?: SubmitAnswerResponse | null;
  onNextQuestion?: () => void;
}

export function QuestionCard({ question, onSubmit, isLoading, answerResult, onNextQuestion }: QuestionCardProps) {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(
    question.alreadyAnswered ? null : null
  );

  const handleSubmit = () => {
    if (selectedOptionId) {
      onSubmit(selectedOptionId);
    }
  };

  const getOptionStyle = (optionId: string) => {
    if (!answerResult) {
      return selectedOptionId === optionId
        ? 'border-blue-600 bg-blue-50'
        : 'border-gray-200 hover:border-gray-300';
    }

    const isSelected = selectedOptionId === optionId;
    const isCorrect = optionId === answerResult.correctOptionId;

    if (isCorrect) {
      return 'border-green-600 bg-green-50';
    } else if (isSelected && !answerResult.correct) {
      return 'border-red-600 bg-red-50';
    } else {
      return 'border-gray-200 opacity-60';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="mb-3">
        {question.question.promptImageUrl && (
          <div className="mb-3">
            <img
              src={question.question.promptImageUrl}
              alt="Question"
              className="max-w-full h-auto rounded-lg max-h-[200px] object-cover mx-auto"
            />
          </div>
        )}
        
        {question.question.promptText && (
          <h3 className="text-lg font-semibold mb-2">
            {question.question.promptText}
          </h3>
        )}

        <div className="text-xs text-gray-500 mb-2">
          Category: {question.question.category}
        </div>
      </div>

      <div className="space-y-2 mb-4">
        {question.options.map((option) => {
          const isCorrect = answerResult?.correctOptionId === option.id;
          const isSelected = selectedOptionId === option.id;
          const showFeedback = !!answerResult;

          return (
            <label
              key={option.id}
              className={`flex items-center p-2.5 border-2 rounded-lg transition-colors ${
                showFeedback ? 'cursor-default' : 'cursor-pointer'
              } ${getOptionStyle(option.id)}`}
            >
              <input
                type="radio"
                name="option"
                value={option.id}
                checked={isSelected}
                onChange={(e) => setSelectedOptionId(e.target.value)}
                className="mr-3"
                disabled={isLoading || question.alreadyAnswered || showFeedback}
              />
              <span className="font-medium mr-2">{option.label}:</span>
              <span className="flex-1">{option.text}</span>
              {showFeedback && isCorrect && (
                <span className="text-green-600 font-semibold ml-2">✓ Correct</span>
              )}
              {showFeedback && isSelected && !answerResult.correct && (
                <span className="text-red-600 font-semibold ml-2">✗ Wrong</span>
              )}
            </label>
          );
        })}
      </div>

      {!answerResult && (
        <Button
          onClick={handleSubmit}
          disabled={!selectedOptionId || isLoading || question.alreadyAnswered}
          className="w-full"
        >
          {isLoading ? 'Submitting...' : question.alreadyAnswered ? 'Already Answered' : 'Submit Answer'}
        </Button>
      )}

      {answerResult && (
        <div className="text-center space-y-2">
          <div className={`text-base font-semibold ${answerResult.correct ? 'text-green-600' : 'text-red-600'}`}>
            {answerResult.correct ? '✓ Correct!' : '✗ Incorrect'}
          </div>
          {answerResult.explanation && (
            <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-lg text-left">
              <p className="text-xs font-semibold text-blue-900 mb-1">Explanation:</p>
              <p className="text-xs text-blue-800">{answerResult.explanation}</p>
            </div>
          )}
          {answerResult.nextPosition !== null && (
            <Button
              onClick={onNextQuestion}
              className="w-full"
            >
              Next Question
            </Button>
          )}
          {answerResult.nextPosition === null && (
            <p className="text-sm text-gray-600">
              This was the last question. Quiz will be finished automatically...
            </p>
          )}
        </div>
      )}
    </div>
  );
}
