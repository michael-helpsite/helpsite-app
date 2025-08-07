"use client";

import { Button } from "@/components/ui/button";
import { Plus, FilePen } from "lucide-react";
import SearchBox from "@/components/search-box";
import Link from "next/link";
import { ArticleRequestModal } from "@/components/articles/article-request-modal";
import React, { useState } from "react";

interface MainContentHeaderProps {
  siteId?: string | string[];
  algoliaCredentials?: any;
}

export default function MainContentHeader({
  siteId,
  algoliaCredentials,
}: MainContentHeaderProps) {
  const [requestUpdateOpen, setRequestUpdateOpen] = useState(false);

  return (
    <>
      <div className="flex flex-col">
        <div className="flex items-center justify-between bg-white rounded-lg">
          <div className="flex gap-2">
            {/* New Article Button */}
            <Link href={`/sites/${siteId}/articles/new`} passHref>
              <Button className="flex items-center bg-blue-500 text-white hover:bg-blue-600">
                <Plus className="h-4 w-4 mr-1" />
                New Article
              </Button>
            </Link>

            {/* Article Request Button */}
            <Button
              variant="outline"
              className="flex items-center border border-[#E4E4E7] bg-white hover:bg-gray-100"
              onClick={() => setRequestUpdateOpen(true)}
            >
              <FilePen className="h-4 w-4 mr-1" />
              <span className="italic">Article Request</span>
            </Button>
          </div>

          {algoliaCredentials && (
            <SearchBox algoliaCredentials={algoliaCredentials} />
          )}
        </div>
      </div>
      <ArticleRequestModal
        open={requestUpdateOpen}
        onClose={() => setRequestUpdateOpen(false)}
        onSubmit={(data: any) => {
          console.log("Request update submitted:", data);
          // You can add API logic here
        }}
        // @ts-ignore
        siteId={siteId}
        // @ts-ignore
        article={null}
      />
    </>
  );
}
