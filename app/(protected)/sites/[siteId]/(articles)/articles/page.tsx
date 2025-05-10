"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import SidebarCard from "@/components/sidebar-card";
import MainContentHeader from "@/components/main-content-header";
import ArticlesTable from "@/components/articles-table";
import { useArticles } from "@/hooks/useArticles";
import { Skeleton } from "@/components/ui/skeleton";
import TableHeader from "@/components/table-header";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import Header from "@/components/header";
import { useSiteCategories } from "@/hooks/useSiteCategories";
import { useSiteCredentials } from "@/hooks/useSiteCredentials";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { ErrorMessage } from "@/components/error-message";

export default function Page() {
  const { siteId } = useParams();
  const [sort, setSort] = useState("");
  const [status, setStatus] = useState("");
  const [visibility, setVisibility] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const { siteCredentials, isLoading: isLoadingSiteCredentials } =
    useSiteCredentials(siteId);

  const { data, error, isLoading } = useArticles(siteId, {
    sort,
    status,
    visibility,
    category_id: categoryId,
  });

  const { data: siteCategories, isLoading: isCategoriesLoading } =
    useSiteCategories(siteId);

  if (error) return <ErrorMessage error={error} resource="articles" />;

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
            siteCategories && (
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
                siteId={siteId}
              />
            )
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
              {!isLoadingSiteCredentials && siteCredentials && (
                <MainContentHeader
                  siteId={siteId}
                  algoliaCredentials={siteCredentials.algolia_credentials}
                />
              )}
              <TableHeader
                articles_count={data.articles_count}
                sort={sort}
                setSort={setSort}
              />
              {data.articles_count == 0 ? (
                <div className="rounded-md bg-[#F4F4F5] py-14 px-4 text-center">
                  <p className="text-sm font-medium leading-normal text-[#18181B] mb-4">
                    When you create a help article, it will show up here.
                    <br />
                    Go ahead, it’s easy!
                  </p>
                  <Link href={`/sites/${siteId}/articles/new`} passHref>
                    <Button className="flex items-center gap-2 bg-blue-500 text-white hover:bg-blue-600 mx-auto">
                      <Plus className="h-4 w-4" />
                      New Article
                    </Button>
                  </Link>
                </div>
              ) : (
                <ArticlesTable siteId={siteId} articles={data.articles} />
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}
