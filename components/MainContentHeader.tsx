"use client";

import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import SearchBox from "@/components/SearchBox";
import TableHeader from "@/components/TableHeader";

export default function MainContentHeader() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm">
        {/* Left: New Article Button */}
        <Button className="flex items-center gap-2 bg-blue-500 text-white hover:bg-blue-600">
          <Plus className="h-4 w-4" /> New Article
        </Button>

        {/* Right: Search Box */}
        <SearchBox />
      </div>
      <TableHeader />
    </div>
  );
}
