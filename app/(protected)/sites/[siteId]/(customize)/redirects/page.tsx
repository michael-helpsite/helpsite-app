"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import RedirectForm from "@/components/redirects/RedirectForm";
import RedirectBulkForm from "@/components/redirects/BulkRedirectForm";
import RedirectsTable from "@/components/redirects/RedirectsTable";

export default function RedirectsPage() {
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
          >
            Learn more.
          </a>
        </p>
      </div>

      <h2 className="text-[16px] leading-none font-medium text-[#18181B]">
        Add Redirect
      </h2>

      <Tabs defaultValue="add-one" className="w-full max-w-2xl">
        <TabsList className="w-full p-0 bg-background justify-start border-b rounded-none">
          <TabsTrigger
            value="add-one"
            className="rounded-none bg-background h-full data-[state=active]:shadow-none border border-transparent border-b-border data-[state=active]:border-border data-[state=active]:border-b-background -mb-[2px] rounded-t"
          >
            <code className="text-[13px]">Add one</code>
          </TabsTrigger>
          <TabsTrigger
            value="bulk-add"
            className="rounded-none bg-background h-full data-[state=active]:shadow-none border border-transparent border-b-border data-[state=active]:border-border data-[state=active]:border-b-background -mb-[2px] rounded-t"
          >
            <code className="text-[13px]">Bulk Add</code>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="add-one">
          <RedirectForm />
        </TabsContent>

        <TabsContent value="bulk-add">
          <RedirectBulkForm />
        </TabsContent>
      </Tabs>

      <RedirectsTable />
    </div>
  );
}
