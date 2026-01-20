import { useState } from 'react';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useRenameCategory } from '@/features/admin/hooks';

interface RenameCategoryDialogProps {
  categoryName: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function RenameCategoryDialog({
  categoryName,
  open,
  onOpenChange,
  onSuccess,
}: RenameCategoryDialogProps) {
  const [newCategoryName, setNewCategoryName] = useState('');
  const renameCategory = useRenameCategory();

  const handleRename = async () => {
    if (!newCategoryName.trim()) {
      toast.error('New category name is required');
      return;
    }

    if (newCategoryName.trim() === categoryName) {
      toast.error('New category name must be different');
      return;
    }

    try {
      const result = await renameCategory.mutateAsync({
        categoryName,
        newCategoryName: newCategoryName.trim(),
      });
      toast.success(`Category renamed from "${categoryName}" to "${result.newCategoryName}"`);
      setNewCategoryName('');
      onOpenChange(false);
      onSuccess?.();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to rename category');
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Rename Category</AlertDialogTitle>
          <AlertDialogDescription>
            Rename category "{categoryName}" to a new name. All questions in this category will be moved to the new category name.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="py-4">
          <Label htmlFor="newCategoryName">New Category Name</Label>
          <Input
            id="newCategoryName"
            type="text"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            placeholder="Enter new category name"
            disabled={renameCategory.isPending}
            className="mt-2"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleRename();
              }
            }}
          />
        </div>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={renameCategory.isPending}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleRename}
            disabled={renameCategory.isPending || !newCategoryName.trim()}
          >
            {renameCategory.isPending ? 'Renaming...' : 'Rename'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
