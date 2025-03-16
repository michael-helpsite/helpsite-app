"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const recentSearches = [
  "Can I create more than one site?",
  "Will my knowledge base article be more friendly?",
  "What is HelpSite?",
];

export default function SearchBox() {
  const [query, setQuery] = useState("");
  const [showRecent, setShowRecent] = useState(false);

  const filteredResults = recentSearches.filter((search) =>
    search.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="relative w-64">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <Input
          type="text"
          placeholder="Find an Article..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setShowRecent(true)}
          onBlur={() => setTimeout(() => setShowRecent(false), 200)}
          className="pl-10 pr-4 py-2 border rounded-lg focus:ring focus:ring-blue-300"
        />
      </div>

      {/* Dropdown List for Recent & Search Results */}
      {showRecent && (
        <div className="absolute left-0 mt-2 w-full bg-white shadow-md rounded-lg border z-10">
          <p className="text-sm text-gray-500 p-2">Recent</p>
          <ul className="divide-y divide-gray-200">
            {filteredResults.length > 0 ? (
              filteredResults.map((search, index) => (
                <li
                  key={index}
                  className="p-2 cursor-pointer hover:bg-gray-100"
                  onMouseDown={() => setQuery(search)}
                >
                  {search}
                </li>
              ))
            ) : (
              <li className="p-2 text-gray-500 text-sm">No results found</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
