import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useGetCategories } from '@/features/quiz/hooks';

interface QuizStartFormProps {
  onSubmit: (category?: string) => void;
  isLoading?: boolean;
}

export function QuizStartForm({ onSubmit, isLoading }: QuizStartFormProps) {
  const [category, setCategory] = useState<string>('all');
  const { data: categories, isLoading: isLoadingCategories } = useGetCategories();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(category === 'all' ? undefined : category);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-6 text-center">Start Quiz</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="category">Category (optional)</Label>
            <Select
              value={category}
              onValueChange={setCategory}
              disabled={isLoading || isLoadingCategories}
            >
              <SelectTrigger id="category">
                <SelectValue placeholder="Select category or leave empty for all" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories?.map((cat) => (
                  <SelectItem key={cat.name} value={cat.name}>
                    {cat.name} ({cat.questionCount} questions)
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={isLoading || isLoadingCategories}
          >
            {isLoading ? 'Starting...' : 'Start Quiz'}
          </Button>
        </form>
      </div>
    </div>
  );
}
