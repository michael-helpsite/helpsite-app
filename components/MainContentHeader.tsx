"use client";

import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import SearchBox from "@/components/SearchBox";

export default function MainContentHeader() {
  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between bg-white rounded-lg">
        {/* Left: New Article Button */}
        <Button className="flex items-center bg-blue-500 text-white hover:bg-blue-600">
          <Plus className="h-4 w-4" /> New Article
        </Button>

        {/* Right: Search Box */}
        <SearchBox />
      </div>
    </div>
  );
}
