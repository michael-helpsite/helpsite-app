"use client";

import { useParams } from "next/navigation";
import { useSite } from "@/hooks/sites/useSite";
import CustomizeSiteForm from "@/components/sites/customize-site-form";
import { Loader2Icon } from "lucide-react";
import { ErrorMessage } from "@/components/error-message";

export default function SiteEditPage() {
  const { siteId } = useParams();
  const { data: site, isLoading, error } = useSite(siteId as string);

  if (error) return <ErrorMessage error={error} resource="site" />;

  if (error) return <p className="text-red-500">Failed to load site data</p>;

  return (
    <div className="bg-white max-w-2xl space-y-6">
      <h2 className="text-[#18181B] text-lg font-medium leading-[28px]">
        Customize Site
      </h2>

      {isLoading ? (
        <Loader2Icon className="animate-spin" />
      ) : (
        <CustomizeSiteForm site={site} />
      )}
    </div>
  );
}
