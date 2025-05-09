"use client";

import { useParams } from "next/navigation";
import { PrivacyForm } from "@/components/sites/privacy-form";
import { useGetPrivacy } from "@/hooks/privacy/useGetPrivacy";
import { Loader2Icon } from "lucide-react";
import { ErrorMessage } from "@/components/error-message";

export default function PrivacySettingsPage() {
  const { siteId } = useParams();
  const { data, isLoading, error } = useGetPrivacy(Number(siteId));

  if (error) return <ErrorMessage error={error} resource="site" />;

  return (
    <div className="max-w-4xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-[18px] leading-[28px] font-medium text-[#18181B]">
          Privacy Settings
        </h1>
        <p className="text-sm leading-[20px] text-[#71717A]">
          Choose a privacy setting to determine who can view your knowledge
          base. Learn more about these options.
        </p>
      </div>

      {isLoading ? (
        <Loader2Icon className="animate-spin" />
      ) : (
        <PrivacyForm initialData={data} />
      )}
    </div>
  );
}
