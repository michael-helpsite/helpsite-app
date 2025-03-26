"use client";

import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import CategoriesTable from "@/components/categories/CategoriesTable";

export default function CategoriesPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-6">
      <div className="flex items-start justify-between flex-col sm:flex-row gap-4 sm:gap-0">
        <div>
          <h1 className="text-[18px] leading-[28px] font-medium text-[#18181B]">
            Manage Categories
          </h1>
          <p className="text-sm text-[#71717A] leading-[20px]">
            Total of 29 articles | 12 sub categories | 3 Categories
          </p>
        </div>

        <Button className="bg-[#3B82F6] text-white">
          <Plus className="w-4 h-4 mr-2" /> New Category
        </Button>
      </div>

      <div className="mt-8">
        <CategoriesTable />
      </div>
    </div>
  );
}
