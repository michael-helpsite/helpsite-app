"use client";

import { Loader2 } from "lucide-react";
import { useCategories } from "@/hooks/categories/useCategories";
import { useParams } from "next/navigation";
import { NewCategoryDialog } from "./category-dialog";
import { CategoriesTable } from "@/components/categories-table";

export default function CategoriesPage() {
  const { siteId } = useParams();
  const {
    data: categories,
    isLoading,
    isError,
  } = useCategories(siteId as string); // Cast to string if needed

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

        <NewCategoryDialog siteId={siteId} categories={categories} />
      </div>

      <div className="mt-8">
        <CategoriesTable categories={categories} />
      </div>
    </div>
  );
}
