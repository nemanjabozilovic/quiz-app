import { useNavigate } from 'react-router-dom';
import { EditQuestionForm } from '@/components/admin/EditQuestionForm';
import { Button } from '@/components/ui/button';

export function AdminEditQuestionPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <Button
            variant="outline"
            onClick={() => navigate(-1)}
            className="mb-4"
          >
            ← Back
          </Button>
          <h1 className="text-3xl font-bold">Edit Question</h1>
        </div>
        <EditQuestionForm />
      </div>
    </div>
  );
}
