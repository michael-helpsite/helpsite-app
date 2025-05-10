"use client";

import { useState, useEffect } from "react";
import { searchClient } from "@algolia/client-search";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { ToastAction } from "@/components/ui/toast";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

interface SearchBoxProps {
  algoliaCredentials?: any;
}

export default function SearchBox({ algoliaCredentials }: SearchBoxProps) {
  const client = searchClient(
    algoliaCredentials?.application_id,
    algoliaCredentials?.search_api_key,
  );
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [results, setResults] = useState<any[]>([]);
  const [showResults, setShowResults] = useState(false);

  const formatHighlight = (html: string) => {
    return html
      .replace(/<em>/g, '<span class="bg-yellow-200 font-medium not-italic">')
      .replace(/<\/em>/g, "</span>");
  };

  // Fetch results from Algolia when query changes
  useEffect(() => {
    const fetchResults = async () => {
      if (query.length > 2) {
        try {
          const { results } = await client.search({
            requests: [
              {
                indexName: algoliaCredentials?.article_index_name,
                query: query,
                hitsPerPage: 50,
              },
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
              {results.map((hit: any, index: number) => (
                <li key={index} className="hover:bg-gray-100">
                  <Link
                    href={hit.admin_edit_path}
                    className="block p-2 text-sm font-sans font-normal leading-[1.42857] text-[#18181B]"
                  >
                    <div
                      className="font-semibold text-[#18181B]"
                      dangerouslySetInnerHTML={{
                        __html: formatHighlight(
                          hit._highlightResult?.title?.value || hit.title,
                        ),
                      }}
                    />
                    {hit._highlightResult?.text?.value && (
                      <div
                        className="text-[#71717A] mt-1 line-clamp-2 text-xs"
                        dangerouslySetInnerHTML={{
                          __html: formatHighlight(
                            hit._highlightResult.text.value,
                          ),
                        }}
                      />
                    )}
                  </Link>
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
