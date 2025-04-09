"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { CategoryForm } from "./form";
import { useCategories } from "@/generated/hooks/useCategories";

export function NewCategoryDialog() {
  const { data, isLoading } = useCategories(1);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-[#3B82F6] text-white">
          <Plus className="w-4 h-4 mr-2" /> New Category
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[488px]">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold leading-none text-foreground">
            New Category
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground leading-normal">
            Create a new category, or make this a subcategory by selecting a
            parent category from the dropdown below.
          </DialogDescription>
        </DialogHeader>

        {!isLoading && <CategoryForm categories={data?.data} />}
      </DialogContent>
    </Dialog>
  );
}
