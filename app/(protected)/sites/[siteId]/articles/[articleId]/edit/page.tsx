"use client";

import { useParams } from "next/navigation";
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
import ArticleForm from "@/components/articles/ArticleForm";
import { useCategories } from "@/hooks/useCategories";
import { useSiteCredentials } from "@/hooks/useSiteCredentials";

export default function Page() {
  const { siteId } = useParams();
  const { siteCredentials, isLoading, error } = useSiteCredentials(siteId);
  const { data: categoriesData } = useCategories(siteId);

  if (isLoading) return <p>Loading editor credentials...</p>;
  if (error) return <p>Error fetching credentials</p>;

  return (
    <>
      <Header>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href={`/sites/${siteId}/articles`}>
                Articles
              </BreadcrumbLink>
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
      {siteCredentials && categoriesData && (
        <ArticleForm
          siteId={siteId}
          froala_key={siteCredentials.froala_key}
          s3UploadSignature={siteCredentials.s3_upload_signature}
          // @ts-ignore
          categories={categoriesData.categories}
        />
      )}
    </>
  );
}
