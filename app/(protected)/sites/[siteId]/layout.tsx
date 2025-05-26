"use client";

import { ReactNode } from "react";
import { useSite } from "@/hooks/sites/useSite";
import { notFound } from "next/navigation";
import { SiteProvider } from "@/app/context/site-context";
import { Loader2Icon } from "lucide-react";

export default function SiteLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: { siteId: string };
}) {
  const { data: site, isLoading, error } = useSite(params.siteId);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[300px]">
        <Loader2Icon className="w-5 h-5 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!site || error) return notFound();

  return <SiteProvider value={site}>{children}</SiteProvider>;
}
