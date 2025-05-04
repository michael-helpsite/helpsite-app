"use client";

import * as React from "react";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { useCategories } from "@/hooks/useCategories";
import { Loader2 } from "lucide-react";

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

  if (isLoading) {
    return <Loader2 className="animate-spin h-6 w-6 text-muted-foreground" />;
  }

  if (isError || !categoriesData) {
    return <p className="text-sm text-red-500">Failed to load categories.</p>;
  }

  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="border border-[#E4E4E7] bg-white rounded-md mt-2">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {categoriesData.map((category: any) => (
          <React.Fragment key={`parent-${category.id}`}>
            <SelectItem value={category.id.toString()}>
              {category.title}
            </SelectItem>

            {category.subcategories?.map((sub: any) => (
              <SelectItem key={`sub-${sub.id}`} value={sub.id.toString()}>
                - {sub.title}
              </SelectItem>
            ))}
          </React.Fragment>
        ))}
      </SelectContent>
    </Select>
  );
};
