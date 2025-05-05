"use client";

import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import SearchBox from "@/components/search-box";
import Link from "next/link";

interface MainContentHeaderProps {
  siteId?: string | string[];
  algoliaCredentials?: any;
}

export default function MainContentHeader({
  siteId,
  algoliaCredentials,
}: MainContentHeaderProps) {
  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between bg-white rounded-lg">
        <Link href={`/sites/${siteId}/articles/new`} passHref>
          <Button className="flex items-center bg-blue-500 text-white hover:bg-blue-600">
            <Plus className="h-4 w-4" /> New Article
          </Button>
        </Link>

        {algoliaCredentials && (
          <SearchBox algoliaCredentials={algoliaCredentials} />
        )}
      </div>
    </div>
  );
}
