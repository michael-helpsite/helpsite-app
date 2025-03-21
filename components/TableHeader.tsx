"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, Check } from "lucide-react";

const sortingOptions = [
  { id: "", label: "Alphabetical" },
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
    <div className="flex items-center justify-between bg-white py-4 rounded-lg">
      <span className="text-lg font-semibold">{articles_count} Articles</span>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="flex items-center justify-between gap-2 w-[208px] overflow-hidden text-ellipsis text-[14px] leading-[20px] font-normal text-[#18181B] font-sans shadow-none"
          >
            {sortingOptions.find((opt) => opt.id === selectedSort)?.label}
            <ChevronDown className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-64">
          <div className="px-4 py-2 text-sm font-semibold leading-[20px] text-[#09090B] font-sans">
            Sort
          </div>
          <DropdownMenuSeparator />
          {sortingOptions.map((option) => (
            <DropdownMenuItem
              key={option.id}
              onClick={() => handleSortChange(option.id)}
              className="flex items-center  gap-2"
            >
              {selectedSort === option.id ? (
                <Check className="h-4 w-4 " />
              ) : (
                <span className="w-4 h-4" />
              )}
              <span>{option.label}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
