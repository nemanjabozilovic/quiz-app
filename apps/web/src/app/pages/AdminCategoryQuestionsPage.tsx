import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGetQuestionsByCategory } from '@/features/admin/hooks';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { RenameCategoryDialog } from '@/components/admin/RenameCategoryDialog';
import { DeleteQuestionDialog } from '@/components/admin/DeleteQuestionDialog';

export function AdminCategoryQuestionsPage() {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const { data: questions, isLoading, error } = useGetQuestionsByCategory(category || '');
  const [isRenameDialogOpen, setIsRenameDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [questionToDelete, setQuestionToDelete] = useState<{ id: string; text: string | null } | null>(null);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-xl">Loading questions...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-xl text-red-600">Failed to load questions</div>
        </div>
      </div>
    );
  }

  const decodedCategory = category ? decodeURIComponent(category) : '';

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-6">
          <Button
            variant="outline"
            onClick={() => navigate('/admin/categories')}
            className="mb-4"
          >
            ← Back to Categories
          </Button>
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold">Questions: {decodedCategory}</h1>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => setIsRenameDialogOpen(true)}
              >
                Rename Category
              </Button>
              <Button onClick={() => navigate('/admin/questions/new')}>
                Add New Question
              </Button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Question</TableHead>
                <TableHead>Difficulty</TableHead>
                <TableHead>Options</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {questions && questions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-gray-500 py-8">
                    No questions found in this category
                  </TableCell>
                </TableRow>
              ) : (
                questions?.map((question) => (
                  <TableRow key={question.id}>
                    <TableCell>
                      <div className="max-w-md">
                        {question.promptImageUrl && (
                          <img
                            src={question.promptImageUrl}
                            alt="Question"
                            className="max-w-xs h-auto rounded mb-2"
                          />
                        )}
                        <div className="font-medium">
                          {question.promptText || 'Image Question'}
                        </div>
                        {question.explanation && (
                          <div className="text-sm text-gray-500 mt-1">
                            {question.explanation}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>{question.difficulty}/5</TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        {question.answerOptions.map((option) => (
                          <div
                            key={option.id}
                            className={`text-sm ${option.isCorrect ? 'text-green-600 font-semibold' : 'text-gray-600'}`}
                          >
                            {option.label}: {option.optionText}
                            {option.isCorrect && ' ✓'}
                          </div>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          question.isActive
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {question.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => navigate(`/admin/questions/${question.id}/edit`)}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setQuestionToDelete({ id: question.id, text: question.promptText });
                            setDeleteDialogOpen(true);
                          }}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          Delete
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        <RenameCategoryDialog
          categoryName={decodedCategory}
          open={isRenameDialogOpen}
          onOpenChange={setIsRenameDialogOpen}
          onSuccess={() => {
            navigate('/admin/categories');
          }}
        />

        {questionToDelete && (
          <DeleteQuestionDialog
            questionId={questionToDelete.id}
            questionText={questionToDelete.text}
            open={deleteDialogOpen}
            onOpenChange={setDeleteDialogOpen}
            onSuccess={() => {
              setQuestionToDelete(null);
            }}
          />
        )}
      </div>
    </div>
  );
}
