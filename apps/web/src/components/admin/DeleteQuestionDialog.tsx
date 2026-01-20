import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useDeleteQuestion } from '@/features/admin/hooks';

interface DeleteQuestionDialogProps {
  questionId: string;
  questionText?: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function DeleteQuestionDialog({
  questionId,
  questionText,
  open,
  onOpenChange,
  onSuccess,
}: DeleteQuestionDialogProps) {
  const deleteQuestion = useDeleteQuestion();

  const handleDelete = async () => {
    try {
      await deleteQuestion.mutateAsync(questionId);
      toast.success('Question deleted successfully');
      onOpenChange(false);
      onSuccess?.();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete question');
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Question</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete this question? {questionText && `"${questionText.substring(0, 100)}${questionText.length > 100 ? '...' : ''}"`} This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleteQuestion.isPending}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={deleteQuestion.isPending}
            className="bg-red-600 hover:bg-red-700"
          >
            {deleteQuestion.isPending ? 'Deleting...' : 'Delete Question'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
