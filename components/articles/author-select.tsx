"use client";

import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Search } from "lucide-react";

const teamMembers = [
  "HelpSite User",
  "Apple Martinez",
  "Isabella Garcia",
  "James Miller",
];

interface AuthorSelectProps {
  value: string | null;
  onChange: (value: string) => void;
  currentUserName: string; // 👈 pass current user
  isNewArticle?: boolean; // 👈 indicate if new
}

export default function AuthorSelect({
  value,
  onChange,
  currentUserName,
  isNewArticle = false,
}: AuthorSelectProps) {
  const [search, setSearch] = useState("");

  // Auto-select current user if new article and no value yet
  useEffect(() => {
    if (isNewArticle && !value) {
      onChange(currentUserName);
    }
  }, [isNewArticle, value, currentUserName, onChange]);

  const filteredMembers = teamMembers.filter((member) =>
    member.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium text-black">Author</Label>

      <Select
        value={value || ""}
        onValueChange={(val) => {
          onChange(val);
          setSearch("");
        }}
      >
        <SelectTrigger className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 shadow-sm hover:bg-gray-50 justify-between">
          <SelectValue
            placeholder="Select author"
            className="flex items-center gap-2"
          />
        </SelectTrigger>

        <SelectContent>
          {/* Search Field with icon */}
          <div className="relative px-2 py-1">
            <Search className="absolute left-4 top-3 h-5 w-5 text-gray-500" />
            <input
              type="text"
              placeholder="Search for team member"
              className="w-full rounded border border-gray-200 pl-10 pr-2 py-2 text-sm focus:outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Filtered Select Items */}
          {filteredMembers.map((member) => (
            <SelectItem key={member} value={member}>
              <div className="flex items-center gap-2 py-1.5">
                <div className="bg-black rounded-full w-5 h-5 flex items-center justify-center">
                  <span className="text-white text-[8px]">▲</span>
                </div>
                <span className="text-sm text-black truncate">{member}</span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
