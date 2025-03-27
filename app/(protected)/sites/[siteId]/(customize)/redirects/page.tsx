"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Copy } from "lucide-react";

const tabs = [
  {
    name: "Add one",
    value: "add-one",
    content: "pnpm dlx shadcn@latest add tabs",
  },
  {
    name: "Bulk Add",
    value: "bulk-add",
    content: "npx shadcn@latest add tabs",
  },
];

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

      <Tabs defaultValue={tabs[0].value} className="w-full max-w-lg">
        <TabsList className="w-full p-0 bg-background justify-start border-b rounded-none">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="rounded-none bg-background h-full data-[state=active]:shadow-none border border-transparent border-b-border data-[state=active]:border-border data-[state=active]:border-b-background -mb-[2px] rounded-t"
            >
              <code className="text-[13px]">{tab.name}</code>
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value}>
            <div className="h-10 flex items-center justify-between border gap-2 rounded-md border-[#E4E4E7] pl-3 pr-1.5">
              <code className="text-[13px]">{tab.content}</code>
              <Button size="icon" variant="secondary" className="h-7 w-7">
                <Copy className="!h-3.5 !w-3.5" />
              </Button>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
