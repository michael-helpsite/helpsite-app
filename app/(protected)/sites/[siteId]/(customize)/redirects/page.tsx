"use client";

import { useRedirects } from "@/hooks/redirects/useRedirects"; // Assuming this is the path
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import RedirectForm from "@/components/redirects/redirect-form";
import RedirectBulkForm from "@/components/redirects/bulk-redirect-form";
import RedirectsTable from "@/components/redirects/redirects-table";
import { useParams } from "next/navigation";
import { Loader2Icon } from "lucide-react";
import { ErrorMessage } from "@/components/error-message";

export default function RedirectsPage() {
  const { siteId } = useParams();
  const { data: redirects, isLoading, error } = useRedirects(siteId);

  if (error) return <ErrorMessage error={error} resource="redirects" />;

  return (
    <div className="max-w-4xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-[18px] leading-[28px] font-medium text-[#18181B]">
          Manage Redirects
        </h1>
        <p className="text-sm leading-[20px] text-[#71717A]">
          Setup redirects from old article URLs to new article URLs. This is
          helpful when migrating an existing FAQ site from another system into
          HelpSite, or to gracefully redirect deleted articles. They will be 301
          permanent redirects.{" "}
          <a
            href="https://help.helpsite.com/articles/redirects"
            className="text-blue-600"
            target="_blank"
          >
            Learn more.
          </a>
        </p>
      </div>

      <h2 className="text-[16px] leading-none font-medium text-[#18181B]">
        Add Redirect
      </h2>

      <Tabs
        defaultValue="add-one"
        className="w-full max-w-1xl border border-[color:var(--HelpSite-border,#E4E4E7)] rounded-md p-4"
      >
        <TabsList className="mb-4">
          <TabsTrigger value="add-one">Add one</TabsTrigger>
          <TabsTrigger value="bulk-add">Bulk Add</TabsTrigger>
        </TabsList>

        <TabsContent value="add-one">
          <RedirectForm siteId={siteId} />
        </TabsContent>

        <TabsContent value="bulk-add">
          <RedirectBulkForm siteId={siteId} />
        </TabsContent>
      </Tabs>

      {isLoading ? (
        <Loader2Icon className="animate-spin" />
      ) : (
        <RedirectsTable redirects={redirects} siteId={siteId} />
      )}
    </div>
  );
}
