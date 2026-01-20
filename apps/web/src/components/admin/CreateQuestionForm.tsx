import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreateQuestion, useGetAdminCategories } from '@/features/admin/hooks';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function CreateQuestionForm() {
  const navigate = useNavigate();
  const createQuestion = useCreateQuestion();
  const { data: categories } = useGetAdminCategories();
  const [formData, setFormData] = useState({
    category: '',
    difficulty: 1,
    promptText: '',
    promptImageUrl: '',
    explanation: '',
    options: [
      { label: 'A', text: '', isCorrect: false },
      { label: 'B', text: '', isCorrect: false },
      { label: 'C', text: '', isCorrect: false },
      { label: 'D', text: '', isCorrect: false },
    ],
  });

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleOptionChange = (index: number, field: 'text' | 'isCorrect', value: string | boolean) => {
    const newOptions = [...formData.options];
    newOptions[index] = { ...newOptions[index], [field]: value };
    setFormData({ ...formData, options: newOptions });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!formData.category.trim()) {
      setError('Category is required');
      return;
    }

    if (!formData.promptText && !formData.promptImageUrl) {
      setError('Either prompt text or image URL is required');
      return;
    }

    const correctCount = formData.options.filter((opt) => opt.isCorrect).length;
    if (correctCount !== 1) {
      setError('Exactly one option must be marked as correct');
      return;
    }

    if (formData.options.some((opt) => !opt.text.trim())) {
      setError('All options must have text');
      return;
    }

    try {
      await createQuestion.mutateAsync({
        category: formData.category,
        difficulty: formData.difficulty,
        promptText: formData.promptText || undefined,
        promptImageUrl: formData.promptImageUrl || undefined,
        explanation: formData.explanation || undefined,
        options: formData.options,
      });

      setSuccess(true);
      
      setTimeout(() => {
        navigate(`/admin/categories/${encodeURIComponent(formData.category)}`);
      }, 1000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create question');
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-6">Create Question</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label htmlFor="category">Category *</Label>
            <div className="space-y-2">
              <Input
                type="text"
                id="category"
                list="category-list"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                placeholder="Select existing category or enter new category name"
                disabled={createQuestion.isPending}
                className="w-full"
              />
              <datalist id="category-list">
                {categories?.map((cat) => (
                  <option key={cat.name} value={cat.name}>
                    {cat.name} ({cat.questionCount} questions)
                  </option>
                ))}
              </datalist>
            </div>
          </div>

          <div>
            <Label htmlFor="difficulty">Difficulty (1-5) *</Label>
            <Input
              id="difficulty"
              type="number"
              min="1"
              max="5"
              value={formData.difficulty}
              onChange={(e) => setFormData({ ...formData, difficulty: parseInt(e.target.value, 10) })}
              required
              disabled={createQuestion.isPending}
            />
          </div>

          <div>
            <Label htmlFor="promptText">Prompt Text</Label>
            <Input
              id="promptText"
              type="text"
              value={formData.promptText}
              onChange={(e) => setFormData({ ...formData, promptText: e.target.value })}
              disabled={createQuestion.isPending}
              placeholder="Question text (or use image URL)"
            />
          </div>

          <div>
            <Label htmlFor="promptImageUrl">Prompt Image URL</Label>
            <Input
              id="promptImageUrl"
              type="url"
              value={formData.promptImageUrl}
              onChange={(e) => setFormData({ ...formData, promptImageUrl: e.target.value })}
              disabled={createQuestion.isPending}
              placeholder="Image URL (or use prompt text)"
            />
          </div>

          <div>
            <Label htmlFor="explanation">Explanation (optional)</Label>
            <Input
              id="explanation"
              type="text"
              value={formData.explanation}
              onChange={(e) => setFormData({ ...formData, explanation: e.target.value })}
              disabled={createQuestion.isPending}
            />
          </div>

          <div>
            <Label>Answer Options *</Label>
            <div className="space-y-3 mt-2">
              {formData.options.map((option, index) => (
                <div key={option.label} className="flex items-center gap-3">
                  <span className="font-medium w-8">{option.label}:</span>
                  <Input
                    type="text"
                    value={option.text}
                    onChange={(e) => handleOptionChange(index, 'text', e.target.value)}
                    disabled={createQuestion.isPending}
                    placeholder={`Option ${option.label}`}
                    className="flex-1"
                  />
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={option.isCorrect}
                      onChange={(e) => handleOptionChange(index, 'isCorrect', e.target.checked)}
                      disabled={createQuestion.isPending}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">Correct</span>
                  </label>
                </div>
              ))}
            </div>
          </div>

          {error && (
            <div className="text-red-600 text-sm">{error}</div>
          )}

          {success && (
            <div className="text-green-600 text-sm">Question created successfully!</div>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={createQuestion.isPending}
          >
            {createQuestion.isPending ? 'Creating...' : 'Create Question'}
          </Button>
        </form>
      </div>
    </div>
  );
}
