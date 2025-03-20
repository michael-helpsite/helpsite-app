"use client";

import { useParams } from "next/navigation";
import { useSite } from "@/hooks/sites/useSite";
import { Skeleton } from "@/components/ui/skeleton";
import CustomizeSiteForm from "@/components/sites/CustomizeSiteForm";

export default function SiteEditPage() {
  const { siteId } = useParams();
  const { data: site, isLoading, error } = useSite(siteId as string);

  if (isLoading) return <Skeleton className="h-96 w-full rounded-lg" />;
  if (error) return <p className="text-red-500">Failed to load site data</p>;

  return (
    <div className="bg-white max-w-2xl mx-auto p-6 space-y-6">
      <h2 className="text-[#18181B] text-lg font-medium leading-[28px]">
        Edit Site
      </h2>
      <CustomizeSiteForm site={site} />
    </div>
  );
}
