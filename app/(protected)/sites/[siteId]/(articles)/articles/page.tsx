"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import SidebarCard from "@/components/SidebarCard";
import MainContentHeader from "@/components/MainContentHeader";
import ArticlesTable from "@/components/ArticlesTable";
import { useArticles } from "@/hooks/useArticles";
import { Skeleton } from "@/components/ui/skeleton";
import TableHeader from "@/components/TableHeader";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import Header from "@/components/Header";
import { useSiteCategories } from "@/hooks/useSiteCategories";
import { useSiteCredentials } from "@/hooks/useSiteCredentials";
import SiteSwitcher from "@/components/SiteSwitcher";

export default function Page() {
  const { siteId } = useParams(); // Get site ID from the URL
  const [sort, setSort] = useState(""); // Sort state
  const [status, setStatus] = useState(""); // Status state
  const [visibility, setVisibility] = useState("");
  const [categoryId, setCategoryId] = useState("");
  useSiteCredentials(siteId);

  const { data, error, isLoading } = useArticles(siteId, {
    sort,
    status,
    visibility,
    category_id: categoryId,
  });

  const { data: siteCategories, isLoading: isCategoriesLoading } =
    useSiteCategories(siteId);

  if (error) return <p className="text-red-500">Error loading articles</p>;

  return (
    <>
      <div className="sticky top-0 z-50 bg-white">
        <Header className="flex justify-between">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbPage>Articles</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Header>
      </div>
      <div className="flex gap-4 p-4">
        <div className="w-72 flex-shrink-0">
          {isCategoriesLoading ? (
            <div className="w-72 flex-shrink-0">
              <Skeleton className="h-96 w-full rounded-lg" />
            </div>
          ) : (
            <SidebarCard
              // @ts-ignore
              categories={siteCategories.categories}
              // @ts-ignore
              site_articles_count={siteCategories.site_articles_count}
              status={status}
              visibility={visibility}
              setStatus={setStatus} // Pass status handler to Sidebar
              setVisibility={setVisibility}
              // @ts-ignore
              setCategoryId={setCategoryId}
            />
          )}
        </div>
        <div className="flex flex-1 flex-col">
          {isLoading ? (
            <div className="flex flex-1 flex-col gap-4 p-6 bg-gray-50 rounded-lg">
              <Skeleton className="h-12 w-full rounded-lg" />
              <div className="flex flex-col gap-4">
                <Skeleton className="h-8 w-1/2 rounded-lg" />
                <Skeleton className="h-64 w-full rounded-lg" />
              </div>
            </div>
          ) : (
            <>
              <MainContentHeader siteId={siteId} />
              <TableHeader
                articles_count={data.articles_count}
                sort={sort}
                setSort={setSort}
              />
              <ArticlesTable siteId={siteId} articles={data.articles} />
            </>
          )}
        </div>
      </div>
    </>
  );
}
