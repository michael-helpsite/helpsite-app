"use client";

import * as React from "react";
import { useState, useMemo } from "react";
import { useCategories } from "@/hooks/categories/useCategories";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  ChevronsUpDown,
  Loader2,
  Search,
  Folder,
  FileText,
  Check,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { NewCategoryDialog } from "@/app/(protected)/sites/[siteId]/(customize)/categories/category-dialog";

type Props = {
  siteId: string;
  value: string | null;
  onChange: (categoryId: string) => void;
};

export default function CategoryDropdown({ siteId, value, onChange }: Props) {
  const { data: categoriesData, isLoading, isError } = useCategories(siteId);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  const filterCategories = (categories: any[], query: string): any[] => {
    const lower = query.toLowerCase();

    return categories
      .map((cat) => {
        const matches = cat.title.toLowerCase().includes(lower);
        const filteredChildren = cat.subcategories
          ? filterCategories(cat.subcategories, query)
          : [];
        if (matches || filteredChildren.length > 0) {
          return {
            ...cat,
            subcategories: filteredChildren,
          };
        }
        return null;
      })
      .filter(Boolean);
  };

  const filteredCategories = useMemo(() => {
    if (!categoriesData) return [];
    if (!search.trim()) return categoriesData;
    return filterCategories(categoriesData, search.trim());
  }, [categoriesData, search]);

  const findSelectedCategory = (categories: any[]): any => {
    for (const cat of categories) {
      if (cat.id.toString() === value) return cat;
      if (cat.subcategories) {
        const found = findSelectedCategory(cat.subcategories);
        if (found) return found;
      }
    }
    return null;
  };

  const selectedCategory = findSelectedCategory(categoriesData || []);

  if (isLoading) {
    return (
      <div className="w-[280px] px-4 py-2 flex items-center justify-center border rounded-md">
        <Loader2 className="animate-spin h-5 w-5 text-muted-foreground" />
      </div>
    );
  }

  if (isError || !categoriesData) {
    return (
      <div className="w-[280px] px-4 py-2 border rounded-md text-sm text-red-500">
        Failed to load categories.
      </div>
    );
  }

  return (
    <>
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="w-[280px] h-10 rounded-md justify-between px-3 py-2 bg-white border border-[#E4E4E7] text-left font-normal"
          >
            <div className="flex flex-col text-start leading-tight truncate">
              <span className="text-sm font-medium text-black truncate">
                {selectedCategory?.title ?? "Select a category"}
              </span>
              <span className="text-xs text-muted-foreground truncate">
                {selectedCategory?.description ?? ""}
              </span>
            </div>
            <ChevronsUpDown className="ml-2 h-4 w-4 text-muted-foreground" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          className="w-[320px] max-h-[400px] overflow-y-auto p-0"
          align="start"
        >
          {/* Search Input */}
          <div className="px-2 py-1 border-b">
            <div className="flex items-center gap-1 rounded-md px-2 py-1">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input
                className="bg-transparent border-none outline-none shadow-none ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 px-1 py-0 h-6 text-sm placeholder:text-muted-foreground"
                placeholder="Search category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <DropdownMenuItem
            onClick={() => setOpenModal(true)}
            className="flex items-center gap-2 cursor-pointer px-3 py-2 text-sm hover:bg-gray-50"
          >
            <Plus className="w-4 h-4 text-black" />
            Create new category
          </DropdownMenuItem>

          <div className="border-b border-[#E4E4E7]" />

          {/* Category Items */}
          {filteredCategories.length === 0 ? (
            <p className="p-2 text-muted-foreground text-sm">
              No results found.
            </p>
          ) : (
            renderCategoryTree(filteredCategories, 0, value, onChange, setOpen)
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
}

// 🔁 Recursive nested rendering with vertical line + indent
function renderCategoryTree(
  categories: any[],
  depth: number,
  selectedId: string | null,
  onSelect: (id: string) => void,
  setOpen: (open: boolean) => void,
): React.ReactNode[] {
  return categories.flatMap((category) => {
    const isLeaf =
      !category.subcategories || category.subcategories.length === 0;
    const Icon = isLeaf ? FileText : Folder;

    const current = (
      <DropdownMenuItem
        key={category.id}
        onClick={() => {
          onSelect(category.id.toString());
          setOpen(false);
        }}
        className="flex justify-between items-center text-sm pr-2"
      >
        <div
          className={`ml-${depth * 2} flex items-center gap-2 pl-3 border-l border-muted`}
        >
          <Icon className="w-4 h-4 text-muted-foreground" />
          <span>{category.title}</span>
        </div>
        {selectedId === category.id.toString() && (
          <Check className="h-4 w-4 text-primary" />
        )}
      </DropdownMenuItem>
    );

    const children = !isLeaf
      ? renderCategoryTree(
          category.subcategories,
          depth + 1,
          selectedId,
          onSelect,
          setOpen,
        )
      : [];

    return [current, ...children];
  });
}
