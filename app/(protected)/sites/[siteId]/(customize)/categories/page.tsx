"use client";

import React from "react";
import { Loader2, Plus } from "lucide-react";
import { useCategories } from "@/hooks/categories/useCategories";
import { useParams } from "next/navigation";
import { NewCategoryDialog } from "./category-dialog";
import { CategoriesTable } from "@/components/categories-table";
import { Button } from "@/components/ui/button";

export default function CategoriesPage() {
  const { siteId } = useParams();
  const {
    data: categories,
    isLoading,
    isError,
  } = useCategories(siteId as string);

  const [dialogOpen, setDialogOpen] = React.useState(false); // 🆕
  const [parentId, setParentId] = React.useState<number | null>(null); // 🆕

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

  const handleAddSubcategory = (id: any) => {
    setParentId(id); // 🆕 set parent id
    setDialogOpen(true); // 🆕 open dialog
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

        {/* External trigger button */}
        <Button
          onClick={() => {
            setParentId(null); // 🆕 Clear parent to create new top-level category
            setDialogOpen(true);
          }}
          className="bg-[#3B82F6] text-white"
        >
          <Plus className="w-4 h-4 mr-2" /> New Category
        </Button>
      </div>

      <div className="mt-8">
        <CategoriesTable
          categories={categories}
          onAddSubcategory={handleAddSubcategory}
          siteId={siteId}
        />
      </div>

      {/* Controlled Dialog at page level */}
      <NewCategoryDialog
        siteId={siteId}
        categories={categories}
        defaultParentId={parentId} // 🆕
        open={dialogOpen} // 🆕
        setOpen={setDialogOpen} // 🆕
      />
    </div>
  );
}
