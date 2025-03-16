"use client";

import { useParams } from "next/navigation";
import SidebarCard from "@/components/SidebarCard";
import MainContentHeader from "@/components/MainContentHeader";
import ArticlesTable from "@/components/ArticlesTable";
import { useArticles } from "@/hooks/useArticles";
import { Skeleton } from "@/components/ui/skeleton";

export default function Page() {
  const { siteId } = useParams(); // Get site ID from the URL

  const { data, error, isLoading } = useArticles(siteId);

  if (isLoading) {
    return (
      <div className="flex gap-4 p-6">
        {/* Sidebar Section */}
        <div className="w-72 flex-shrink-0">
          <Skeleton className="h-96 w-full rounded-lg" />
        </div>

        {/* Main Content Section */}
        <div className="flex flex-1 flex-col gap-4 p-6 bg-gray-50 rounded-lg">
          {/* Header Skeleton */}
          <Skeleton className="h-12 w-full rounded-lg" />

          {/* Table Skeleton */}
          <div className="flex flex-col gap-4">
            <Skeleton className="h-8 w-1/2 rounded-lg" />
            <Skeleton className="h-64 w-full rounded-lg" />
          </div>
        </div>
      </div>
    );
  }

  if (error) return <p className="text-red-500">Error loading articles</p>;

  return (
    <div className="flex gap-4 p-6">
      {/* Sidebar Section */}
      <div className="w-72 flex-shrink-0">
        <SidebarCard
          categories={data.categories}
          site_articles_count={data.site_articles_count}
        />
      </div>

      {/* Main Content Section */}
      <div className="flex flex-1 flex-col gap-4 p-6 bg-gray-50 rounded-lg">
        {/* Header Section */}
        <MainContentHeader />

        {/* Grid Content */}
        <ArticlesTable articles={data.articles} />
      </div>
    </div>
  );
}
