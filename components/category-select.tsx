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
  ChevronDown,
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
          return { ...cat, subcategories: filteredChildren };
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
      <div className="w-full px-3 h-9 flex items-center justify-center border rounded-md">
        <Loader2 className="animate-spin h-4 w-4 text-muted-foreground" />
      </div>
    );
  }

  if (isError || !categoriesData) {
    return (
      <div className="w-full px-3 h-9 flex items-center border rounded-md text-sm text-red-500">
        Failed to load categories.
      </div>
    );
  }

  return (
    <>
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger asChild>
          {/* Styled like shadcn SelectTrigger */}
          <Button
            variant="outline"
            className="w-full h-9 rounded-md justify-between px-3 bg-white border border-[#E4E4E7] text-left font-normal"
          >
            <span className="text-sm truncate">
              {selectedCategory?.title ?? "Select a category"}
            </span>
            <ChevronDown className="ml-2 h-4 w-4 text-muted-foreground shrink-0" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          // Make menu the same width as trigger
          className="w-[--radix-dropdown-menu-trigger-width] max-h-[400px] overflow-y-auto p-0"
          align="start"
        >
          {/* Search */}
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
            <p className="p-2 text-muted-foreground text-sm">No results found.</p>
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
          if (newCategory?.id) onChange(newCategory.id.toString());
          setOpenModal(false);
        }}
      />
    </>
  );
}

// Recursive renderer (uses inline marginLeft to avoid dynamic Tailwind classes)
function renderCategoryTree(
  categories: any[],
  depth: number,
  selectedId: string | null,
  onSelect: (id: string) => void,
  setOpen: (open: boolean) => void
): React.ReactNode[] {
  return categories.flatMap((category) => {
    const isLeaf = !category.subcategories || category.subcategories.length === 0;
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
          className="flex items-center gap-2 pl-3 border-l border-muted"
          style={{ marginLeft: depth * 8 }} // 8px * depth
        >
          <Icon className="w-4 h-4 text-muted-foreground" />
          <span className="truncate">{category.title}</span>
        </div>
        {selectedId === category.id.toString() && (
          <Check className="h-4 w-4 text-primary shrink-0" />
        )}
      </DropdownMenuItem>
    );

    const children = !isLeaf
      ? renderCategoryTree(
        category.subcategories,
        depth + 1,
        selectedId,
        onSelect,
        setOpen
      )
      : [];

    return [current, ...children];
  });
}
