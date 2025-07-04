"use client";

import * as React from "react";
import { useState, useMemo } from "react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Search, ChevronDown, Plus } from "lucide-react";
import { useCategories } from "@/hooks/useCategories";
import { NewCategoryDialog } from "@/app/(protected)/sites/[siteId]/(customize)/categories/category-dialog";

interface CategorySelectProps {
  siteId: any;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const CategorySelect: React.FC<CategorySelectProps> = ({
  siteId,
  value,
  onChange,
  placeholder = "Select a category",
}) => {
  const { data: categoriesData, isLoading, isError } = useCategories(siteId);
  const [search, setSearch] = useState("");
  const [openModal, setOpenModal] = useState(false);

  const filteredCategories = useMemo(() => {
    if (!categoriesData) return [];
    if (!search.trim()) return categoriesData;
    const lowerSearch = search.toLowerCase();
    return categoriesData.filter((category: any) =>
      category.title.toLowerCase().includes(lowerSearch),
    );
  }, [categoriesData, search]);

  if (isLoading) {
    return <Loader2 className="animate-spin h-6 w-6 text-muted-foreground" />;
  }

  if (isError || !categoriesData) {
    return <p className="text-sm text-red-500">Failed to load categories.</p>;
  }

  const selectedCategory = categoriesData.find(
    (category: any) => category.id.toString() === value,
  );

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="justify-between w-full h-10 rounded-md text-left font-normal mt-2 border border-[#E4E4E7] bg-white"
          >
            {selectedCategory?.title || placeholder}
            <ChevronDown className="w-4 h-4 opacity-50" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="start"
          className="w-[var(--radix-dropdown-menu-trigger-width)] p-0 mt-0 rounded-lg border border-[#E4E4E7] bg-white"
        >
          {/* Search Bar */}
          <div className="px-3 py-2 border-b border-[#E4E4E7] flex items-center gap-2">
            <Search className="w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-8 text-sm bg-transparent border-0 p-0 focus-visible:ring-0 focus-visible:ring-offset-0 shadow-none placeholder:text-muted-foreground text-black"
            />
          </div>

          {/* Create new category */}
          <DropdownMenuItem
            onClick={() => setOpenModal(true)}
            className="flex items-center gap-2 cursor-pointer px-3 py-2 text-sm hover:bg-gray-50"
          >
            <Plus className="w-4 h-4 text-black" />
            Create new category
          </DropdownMenuItem>

          {/* Divider below Create new category */}
          <div className="border-b border-[#E4E4E7]" />

          {/* Category List */}
          {filteredCategories.length > 0 ? (
            filteredCategories.map((category: any) => (
              <DropdownMenuItem
                key={`parent-${category.id}`}
                onClick={() => onChange(category.id.toString())}
                className="cursor-pointer pl-9 pr-3 py-2 text-sm hover:bg-gray-50 text-black"
              >
                {category.title}
              </DropdownMenuItem>
            ))
          ) : (
            <div className="p-3 text-sm text-muted-foreground">
              No categories found.
            </div>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      <NewCategoryDialog
        siteId={siteId}
        categories={categoriesData}
        open={openModal}
        setOpen={setOpenModal}
        onSuccess={(newCategory: any) => {
          // Auto-select newly created category
          if (newCategory && newCategory.id) {
            onChange(newCategory.id.toString());
          }
          setOpenModal(false); // ensure modal closes
        }}
      />
    </>
  );
};
