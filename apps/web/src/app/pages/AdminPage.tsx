import { CreateQuestionForm } from '@/components/admin/CreateQuestionForm';

export function AdminPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>
        <CreateQuestionForm />
      </div>
    </div>
  );
}
