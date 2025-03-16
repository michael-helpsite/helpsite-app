"use client";

import { useParams } from "next/navigation";
import SidebarCard from "@/components/SidebarCard";
import MainContentHeader from "@/components/MainContentHeader";
import ArticlesTable from "@/components/ArticlesTable";

export default function Page() {
  const { siteId } = useParams(); // Get site ID from the URL

  return (
    <div className="flex gap-4 p-6">
      {/* Sidebar Section */}
      <div className="w-72 flex-shrink-0">
        <SidebarCard />
      </div>

      {/* Main Content Section */}
      <div className="flex flex-1 flex-col gap-4 p-6 bg-gray-50 rounded-lg">
        {/* Header Section */}
        <MainContentHeader />

        {/* Grid Content */}
        <ArticlesTable />

        <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min" />
      </div>
    </div>
  );
}
