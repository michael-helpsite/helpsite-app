"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useRouter, useParams, usePathname } from "next/navigation";
import { useState, useEffect } from "react";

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
    <Tabs
      orientation="vertical"
      value={activeTab}
      onValueChange={handleTabChange}
      className="max-w-full w-full flex items-start gap-4 justify-center"
    >
      <TabsList className="shrink-0 grid grid-cols-1 gap-1 p-0 bg-background">
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab.value}
            value={tab.value}
            className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground justify-start px-3 py-1.5"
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
  );
}
