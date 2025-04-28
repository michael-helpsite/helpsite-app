"use client";

import React from "react";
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

interface NewCategoryDialogProps {
  siteId: any;
}

export function NewCategoryDialog({ siteId }: NewCategoryDialogProps) {
  const { data, isLoading } = useCategories(siteId); // you passed 1 before but should be dynamic
  const [open, setOpen] = React.useState(false); // 🆕

  return (
    <Dialog open={open} onOpenChange={setOpen}>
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

        {!isLoading && (
          <CategoryForm
            siteId={siteId}
            categories={data?.data}
            onSuccess={() => setOpen(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
