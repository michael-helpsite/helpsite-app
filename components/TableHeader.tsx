"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, Check } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const sortingOptions = [
  { id: "alphabetical", label: "Alphabetical" },
  { id: "created_at", label: "Oldest First" },
  { id: "-created_at", label: "Newest First" },
  { id: "-updated_at", label: "Updated Recently" },
  { id: "updated_least", label: "Updated Least Recently" },
];

interface TableHeaderProps {
  articles_count?: number;
  setSort: (sort: string) => void;
  sort?: string;
}

export default function TableHeader({
  articles_count,
  setSort,
  sort,
}: TableHeaderProps) {
  const [selectedSort, setSelectedSort] = useState(sort);

  const handleSortChange = (sort: string) => {
    setSelectedSort(sort);
    setSort(sort); // Update the parent component
  };

  return (
    <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm">
      <span className="text-lg font-semibold">{articles_count} Articles</span>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="flex items-center gap-2">
            {sortingOptions.find((opt) => opt.id === selectedSort)?.label}
            <ChevronDown className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-64">
          <div className="px-4 py-2 text-sm font-medium text-gray-500">
            Sort
          </div>
          <Separator className="my-1" />
          {sortingOptions.map((option) => (
            <DropdownMenuItem
              key={option.id}
              onClick={() => handleSortChange(option.id)}
              className="flex items-center justify-between"
            >
              <span>{option.label}</span>
              {selectedSort === option.id && (
                <Check className="h-4 w-4 text-blue-500" />
              )}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
