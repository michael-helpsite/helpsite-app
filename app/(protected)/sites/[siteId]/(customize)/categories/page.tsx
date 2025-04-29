"use client";

import React from "react";
import { Loader2, Plus } from "lucide-react";
import { useCategories } from "@/hooks/categories/useCategories";
import { useParams } from "next/navigation";
import { NewCategoryDialog } from "./category-dialog";
import { CategoriesTable } from "@/components/categories-table";
import { Button } from "@/components/ui/button";
import { useGetCategory } from "@/hooks/categories/useGetCategory"; // ✅ Import fetch category details

export default function CategoriesPage() {
  const { siteId } = useParams();
  const {
    data: categories,
    isLoading,
    isError,
  } = useCategories(siteId as string);

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [parentId, setParentId] = React.useState<number | null>(null);
  const [editCategoryId, setEditCategoryId] = React.useState<number | null>(
    null,
  );

  const { data: editCategoryData, isLoading: isEditLoading } = useGetCategory(
    siteId,
    editCategoryId,
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center">
        <Loader2 className="animate-spin h-6 w-6 text-muted-foreground" />
      </div>
    );
  }

  if (isError) {
    return <div>Error loading categories</div>;
  }

  const handleAddSubcategory = (parentId: number) => {
    setEditCategoryId(null); // Clear editing
    setParentId(parentId); // Set parent id for subcategory
    setDialogOpen(true); // Open dialog
  };

  const handleCreateCategory = () => {
    setParentId(null); // Clear parent for top-level
    setEditCategoryId(null); // Clear editing
    setDialogOpen(true); // Open dialog
  };

  const handleEditCategory = (id: number) => {
    setParentId(null); // No parent setting on edit
    setEditCategoryId(id); // Set edit id
    setDialogOpen(true); // Open dialog
  };

  return (
    <div className="max-w-6xl">
      <div className="flex items-start justify-between flex-col sm:flex-row gap-4 sm:gap-0">
        <div>
          <h1 className="text-[18px] leading-[28px] font-medium text-[#18181B]">
            Manage Categories
          </h1>
          <p className="text-sm text-[#71717A] leading-[20px]">
            Total of {categories.length} categories
          </p>
        </div>

        {/* External trigger for creating new category */}
        <Button
          onClick={handleCreateCategory}
          className="bg-[#3B82F6] text-white"
        >
          <Plus className="w-4 h-4 mr-2" /> New Category
        </Button>
      </div>

      <div className="mt-8">
        <CategoriesTable
          categories={categories}
          siteId={siteId}
          onAddSubcategory={handleAddSubcategory}
          onEditCategory={handleEditCategory} // 🆕
        />
      </div>

      <NewCategoryDialog
        siteId={siteId}
        categories={categories}
        defaultParentId={parentId}
        editCategory={editCategoryData}
        open={dialogOpen}
        setOpen={setDialogOpen}
        isEdit={!!editCategoryId}
      />
    </div>
  );
}
