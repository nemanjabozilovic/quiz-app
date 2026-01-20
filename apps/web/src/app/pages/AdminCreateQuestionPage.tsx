import { useNavigate } from 'react-router-dom';
import { CreateQuestionForm } from '@/components/admin/CreateQuestionForm';
import { Button } from '@/components/ui/button';

export function AdminCreateQuestionPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <Button
            variant="outline"
            onClick={() => navigate('/admin/categories')}
            className="mb-4"
          >
            ← Back to Categories
          </Button>
          <h1 className="text-3xl font-bold">Create New Question</h1>
        </div>
        <CreateQuestionForm />
      </div>
    </div>
  );
}
