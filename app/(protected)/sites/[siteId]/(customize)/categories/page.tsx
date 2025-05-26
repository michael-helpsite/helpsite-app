"use client";

import React from "react";
import { Loader2, Plus } from "lucide-react";
import { useCategories } from "@/hooks/categories/useCategories";
import { useParams } from "next/navigation";
import { NewCategoryDialog } from "./category-dialog";
import { CategoriesTable } from "@/components/categories-table";
import { Button } from "@/components/ui/button";
import { useGetCategory } from "@/hooks/categories/useGetCategory";
import { ErrorMessage } from "@/components/error-message";

export default function CategoriesPage() {
  const { siteId } = useParams();
  const {
    data: categories,
    isLoading,
    error,
    refetch,
    isFetching
  } = useCategories(siteId as string);

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [parentId, setParentId] = React.useState<number | null>(null);
  const [editCategoryId, setEditCategoryId] = React.useState<number | null>(
    null,
  );

  const { data: editCategoryData, isLoading: isLoadingCategory } =
    useGetCategory(siteId, editCategoryId);

  if (isLoading || isFetching) {
    return (
      <div className="flex items-center justify-center">
        <Loader2 className="animate-spin h-6 w-6 text-muted-foreground" />
      </div>
    );
  }

  if (error) return <ErrorMessage error={error} resource="categories" />;

  const handleAddSubcategory = (parentId: number) => {
    setEditCategoryId(null);
    setParentId(parentId); // Set parent id for subcategory
    setDialogOpen(true); // Open dialog
  };

  const handleCreateCategory = () => {
    setParentId(null); // Clear parent for top-level
    setEditCategoryId(null); // Clear editing
    setDialogOpen(true); // Open dialog
  };

  const handleEditCategory = (id: number) => {
    setParentId(null);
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

        <Button
          onClick={handleCreateCategory}
          className="bg-[#3B82F6] text-white hover:bg-[#2563EB] transition-colors focus:outline-none focus:ring-2 focus:ring-blue-300"
        >
          <Plus className="w-4 h-4 mr-2" /> New Category
        </Button>
      </div>

      {categories.length == 0 ? (
        <div className="rounded-md bg-[#F4F4F5] py-14 px-4 text-center">
          <p className="text-sm font-medium leading-normal text-[#18181B] mb-4">
            When you create a category, it will show up here.
            <br />
            Go ahead, it’s easy!
          </p>
          <Button
            onClick={handleCreateCategory}
            className="flex items-center gap-2 bg-blue-500 text-white hover:bg-blue-600 focus:ring-2 focus:ring-blue-300 transition-colors mx-auto"
          >
            <Plus className="h-4 w-4" />
            New Category
          </Button>
        </div>
      ) : (
        <div className="mt-8">
          <CategoriesTable
            categories={categories}
            siteId={siteId}
            onAddSubcategory={handleAddSubcategory}
            onEditCategory={handleEditCategory}
            refetch={refetch}
          />
        </div>
      )}

      {dialogOpen &&
        (!editCategoryId || (editCategoryData && !isLoadingCategory)) && (
          <NewCategoryDialog
            siteId={siteId}
            categories={categories}
            defaultParentId={parentId}
            editCategory={editCategoryData}
            open={dialogOpen}
            setOpen={setDialogOpen}
            isEdit={!!editCategoryId}
          />
        )}
    </div>
  );
}
