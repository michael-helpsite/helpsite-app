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
  open: boolean;
  setOpen: (open: boolean) => void;
}

export function NewCategoryDialog({
  siteId,
  categories,
  defaultParentId,
  open,
  setOpen,
}: NewCategoryDialogProps) {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[488px]">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold leading-none text-foreground">
            {defaultParentId ? "New Subcategory" : "New Category"}
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground leading-normal">
            {defaultParentId
              ? "Create a new subcategory under selected parent."
              : "Create a new category or select a parent to make a subcategory."}
          </DialogDescription>
        </DialogHeader>

        <CategoryForm
          siteId={siteId}
          categories={categories}
          parentId={defaultParentId}
          onSuccess={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
