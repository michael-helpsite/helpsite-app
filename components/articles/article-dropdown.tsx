"use client";

import { useMemo, useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { ChevronDown, Check, Loader2, Search } from "lucide-react";
import { useArticles } from "@/hooks/useArticles";
import { Label } from "@/components/ui/label";

type Article = {
  id: number;
  title: string;
  status: string;
  public_url: string | null;
};

type ArticleDropdownProps = {
  siteId: string | number;
  value?: number | string;
  onChange?: (id: string) => void;
};

export default function ArticleDropdown({
  siteId,
  value,
  onChange,
}: ArticleDropdownProps) {
  // @ts-ignore
  const { data, isLoading, isError } = useArticles(siteId);
  const [search, setSearch] = useState("");

  const articles: Article[] = data?.articles || [];

  const selectedArticle = articles.find(
    (a) => a.id.toString() === value?.toString(),
  );

  const filteredArticles = useMemo(() => {
    return articles.filter((article) =>
      article.title.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search, articles]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center">
        <Loader2 className="animate-spin h-6 w-6 text-muted-foreground" />
      </div>
    );
  }

  if (isError) {
    return <div>Error loading articles</div>;
  }

  return (
    <div className="mt-4">
      <Label className="text-sm font-medium text-black">Article</Label>
      <DropdownMenu>
        <DropdownMenuTrigger className="mt-1 w-full h-10 px-3 flex items-center justify-between border rounded-md bg-white shadow-sm text-sm font-medium text-left focus:outline-none">
          <span className="truncate">
            {selectedArticle?.title || "Select article"}
          </span>
          <ChevronDown className="h-4 w-4 text-muted-foreground ml-1" />
        </DropdownMenuTrigger>

        <DropdownMenuContent
          className="min-w-[--radix-dropdown-menu-trigger-width] p-0"
          align="start"
        >
          <div className="relative p-2 pb-1">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
              <Search className="h-4 w-4" />
            </span>
            <Input
              placeholder="Search for article"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-8 pl-9 text-sm placeholder:text-muted-foreground"
            />
          </div>

          <div className="max-h-[300px] overflow-y-auto px-1 py-1">
            {filteredArticles.length > 0 ? (
              filteredArticles.map((article) => (
                <DropdownMenuItem
                  key={article.id}
                  onClick={() => {
                    // @ts-ignore
                    onChange?.(article.id);
                    setSearch("");
                  }}
                  className="flex items-center justify-between px-2 py-1.5 cursor-pointer"
                >
                  <span className="text-sm leading-tight truncate">
                    {article.title}
                  </span>
                  {value?.toString() === article.id.toString() && (
                    <Check className="h-4 w-4 text-muted-foreground" />
                  )}
                </DropdownMenuItem>
              ))
            ) : (
              <div className="px-3 py-2 text-sm text-muted-foreground">
                No articles found.
              </div>
            )}
          </div>

          <DropdownMenuSeparator />
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
