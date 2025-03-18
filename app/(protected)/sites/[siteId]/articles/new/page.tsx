"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { useArticles } from "@/hooks/useArticles";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbLink,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Header from "@/components/Header";
import ArticleForm from "@/app/(protected)/sites/[siteId]/articles/new/components/ArticleForm";

export default function Page() {
  const { siteId } = useParams(); // Get site ID from the URL
  const [sort, setSort] = useState(""); // Sort state
  const [status, setStatus] = useState(""); // Status state
  const [visibility, setVisibility] = useState("");

  const { data, error, isLoading } = useArticles(siteId, {
    sort,
    status,
    visibility,
  });

  return (
    <>
      <Header>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Articles</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>New Article</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </Header>
      {isLoading && (
        <div className="flex gap-4 p-6">
          <div className="w-72 flex-shrink-0">
            <Skeleton className="h-96 w-full rounded-lg" />
          </div>
          <div className="flex flex-1 flex-col gap-4 p-6 bg-gray-50 rounded-lg">
            <Skeleton className="h-12 w-full rounded-lg" />
            <div className="flex flex-col gap-4">
              <Skeleton className="h-8 w-1/2 rounded-lg" />
              <Skeleton className="h-64 w-full rounded-lg" />
            </div>
          </div>
        </div>
      )}
      {error && <p className="text-red-500">Error loading articles</p>}
      <ArticleForm />
    </>
  );
}
