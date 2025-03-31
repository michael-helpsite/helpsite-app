"use client";

import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useRouter, useParams, usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Alert, AlertDescription } from "@/components/ui/alert";

const tabs = [
  { label: "Main Layout", value: "main", url: "/layout" },
  { label: "Home Page", value: "home", url: "/home" },
  { label: "Category Page", value: "category", url: "/category" },
  { label: "Article Page", value: "article", url: "/article" },
  { label: "Search Results", value: "search", url: "/search" },
  { label: "Contact Page", value: "contact", url: "/contact" },
  {
    label: "Contact Page Submitted",
    value: "submitted",
    url: "/contact_submitted",
  },
  { label: "Page Not Found", value: "not-found", url: "/not_found" },
];

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const params = useParams();
  const pathname = usePathname();
  const siteId = params.siteId as string;

  const currentTab =
    tabs.find((tab) => pathname.endsWith(tab.url))?.value || tabs[0].value;
  const [activeTab, setActiveTab] = useState(currentTab);

  useEffect(() => {
    setActiveTab(currentTab);
  }, [currentTab]);

  const handleTabChange = (value: string) => {
    const matchedTab = tabs.find((tab) => tab.value === value);
    if (matchedTab) {
      router.push(`/sites/${siteId}/templates${matchedTab.url}`);
    }
  };

  return (
    <div className="space-y-2">
      <h1 className="text-[18px] leading-[28px] font-medium text-[#18181B]">
        Customize Layout & HTML
      </h1>
      <p className="text-sm text-[#71717A] leading-[20px]">
        <div className="flex items-center space-x-4 flex-wrap justify-between">
          <div className="flex space-x-4">
            <Link
              href="https://help.helpsite.com"
              target="_blank"
              className="text-blue-600 no-underline"
            >
              Need help?
            </Link>
            <Link
              href="https://help.helpsite.com/articles/6-custom-htmlcss"
              target="_blank"
              className="text-blue-600 no-underline"
            >
              Documentation
            </Link>
            <Link
              href="https://shopify.github.io/liquid/basics/introduction/"
              target="_blank"
              className="text-blue-600 no-underline"
            >
              Liquid
            </Link>
          </div>
          <Button className="flex items-center bg-[#2563EB] text-white h-10 px-4 py-2 rounded-md">
            Save Template
          </Button>
        </div>
      </p>

      {/* Trial Alert */}
      <Alert className="bg-blue-50 border border-blue-400 text-blue-700 hidden">
        <AlertDescription>
          You are able to use this feature during your 30 day free trial.
          Upgrade to the Gold plan if you'd like your Layout/HTML to stick
          around beyond that time.
        </AlertDescription>
      </Alert>

      {/* Main Content and Tabs */}
      <Tabs
        orientation="vertical"
        value={activeTab}
        onValueChange={handleTabChange}
        className="max-w-full w-full flex items-start gap-4 justify-center"
      >
        <TabsList className="shrink-0 grid grid-cols-1 h-full w-fit gap-1 bg-white">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="data-[state=active]:bg-[#F4F4F5] data-[state=active]:text-[#18181B] justify-start px-3 py-1.5"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        <div className="w-full">
          {tabs.map((tab) => (
            <TabsContent key={tab.value} value={tab.value}>
              {children}
            </TabsContent>
          ))}
        </div>
      </Tabs>
    </div>
  );
}
