"use client";

import { Button } from "@/components/ui/button";
import { Loader2, Plus } from "lucide-react";
import CategoriesTable from "@/components/categories/CategoriesTable";
import { useCategories } from "@/hooks/categories/useCategories";
import { useParams } from "next/navigation";

export default function CategoriesPage() {
  const { siteId } = useParams();
  const { data: categories, isLoading, isError } = useCategories(siteId); // Fetch categories

  if (isLoading) {
    return (
      <div className="flex items-center justify-center">
        <Loader2 className="animate-spin h-6 w-6 text-muted-foreground" />
      </div>
    );
  }

  if (isError) {
    return <div>Error loading categories</div>; // Show error state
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

        <Button className="bg-[#3B82F6] text-white">
          <Plus className="w-4 h-4 mr-2" /> New Category
        </Button>
      </div>

      <div className="mt-8">
        <CategoriesTable categories={categories} /> {/* Pass categories data */}
      </div>
    </div>
  );
}
