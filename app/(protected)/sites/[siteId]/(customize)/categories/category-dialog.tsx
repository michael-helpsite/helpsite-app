"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CategoryForm } from "./form";

interface NewCategoryDialogProps {
  siteId: any;
  categories: { id: number; title: string }[];
  defaultParentId?: number | null;
  editCategory?: { id: number; title: string; parent_id?: number | null };
  open: boolean;
  setOpen: (open: boolean) => void;
  isEdit?: boolean;
  onSuccess?: (result: any) => void;
}

export function NewCategoryDialog({
  siteId,
  categories,
  defaultParentId,
  editCategory,
  open,
  setOpen,
  isEdit,
  onSuccess
}: NewCategoryDialogProps) {
  const handleSuccess = (result: any) => {
    onSuccess?.(result); // call parent onSuccess if provided
    setOpen(false); // close modal
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="w-[90vw] max-w-md sm:max-w-lg md:max-w-xl max-h-[90vh] overflow-y-auto p-6">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold leading-none text-foreground">
            {isEdit ? "Edit Category" : "New Category"}
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground leading-normal">
            {isEdit
              ? "Edit the selected category below."
              : "Create a new category, or make this a subcategory by selecting a parent."}
          </DialogDescription>
        </DialogHeader>

        <CategoryForm
          siteId={siteId}
          categories={categories}
          parentId={defaultParentId}
          defaultValues={editCategory}
          onSuccess={handleSuccess}
        />
      </DialogContent>
    </Dialog>
  );
}
