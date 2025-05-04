"use client";

import { useState, useEffect } from "react";
import { searchClient } from "@algolia/client-search";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { ToastAction } from "@/components/ui/toast";
import { useToast } from "@/hooks/use-toast";

// Algolia API Credentials
const ALGOLIA_APP_ID = "II7E57M576";
const ALGOLIA_SEARCH_KEY =
  "ZDJlOWIzMWRjY2I2NjYyODA1MWMwZjk1ZjgwYzY2NWY2ZDg4ODlmMWIwYjU5MDc3OTBlYWIzMzhkMzQ5NDk0ZHRhZ0ZpbHRlcnM9JTVCJTIyc2l0ZV8xJTIyJTVEJnZhbGlkVW50aWw9MTc0MjM4OTc1Mg==";
const ALGOLIA_INDEX_NAME = "Article_development";

// ✅ Correct way to initialize Algolia
const client = searchClient(ALGOLIA_APP_ID, ALGOLIA_SEARCH_KEY);

export default function SearchBox() {
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [results, setResults] = useState<any[]>([]);
  const [showResults, setShowResults] = useState(false);

  // Fetch results from Algolia when query changes
  useEffect(() => {
    const fetchResults = async () => {
      if (query.length > 2) {
        try {
          const { results } = await client.search({
            requests: [
              { indexName: ALGOLIA_INDEX_NAME, query: query, hitsPerPage: 50 },
            ],
          });

          // @ts-ignore
          const { hits } = results[0];

          setResults(hits);
          setShowResults(true);
        } catch {
          toast({
            title: "Something went wrong",
            description: "Algolia search error",
            variant: "destructive",
            action: <ToastAction altText="Try again">Try again</ToastAction>,
          });
          setResults([]);
          setShowResults(false);
        }
      } else {
        setResults([]);
        setShowResults(false);
      }
    };

    fetchResults();
  }, [query]);

  return (
    <div className="relative w-full ml-5">
      {/* Search Input */}
      <div className="relative">
        <Search className="h-[16px] absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <Input
          type="text"
          placeholder="Find an Article..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setShowResults(true)}
          onBlur={() => setTimeout(() => setShowResults(false), 200)}
          className="pl-10 pr-4 py-2 border rounded-lg focus:ring focus:ring-blue-300 shadow-none"
        />
      </div>

      {/* Dropdown List for Algolia Search Results */}
      {showResults && (
        <div className="absolute left-0 mt-2 w-full bg-white shadow-md rounded-lg border z-10 overflow-hidden">
          {results.length > 0 ? (
            <ul className="divide-y divide-gray-200">
              {results.map((hit, index) => (
                <li
                  key={index}
                  className="p-2 cursor-pointer hover:bg-gray-100 truncate text-sm font-sans font-normal leading-[1.42857] text-[#18181B]"
                  onMouseDown={() => setQuery(hit.title)}
                >
                  {hit.title}
                </li>
              ))}
            </ul>
          ) : (
            <p className="p-2 text-gray-500 text-sm truncate font-sans font-normal leading-[1.42857]">
              No results found
            </p>
          )}
        </div>
      )}
    </div>
  );
}
