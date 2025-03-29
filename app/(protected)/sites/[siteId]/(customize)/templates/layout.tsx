"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

import { useState } from "react";

const tabs = [
  { label: "Main Layout", value: "main" },
  { label: "Home Page", value: "home" },
  { label: "Category Page", value: "category" },
  { label: "Article Page", value: "article" },
  { label: "Search Results", value: "search" },
  { label: "Contact Page", value: "contact" },
  { label: "Contact Page Submitted", value: "submitted" },
  { label: "Page Not Found", value: "not-found" },
];

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Tabs
      orientation="vertical"
      defaultValue={tabs[0].value}
      className="max-w-full w-full flex items-start gap-4 justify-center "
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
