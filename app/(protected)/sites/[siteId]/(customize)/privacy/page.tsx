"use client";

import { PrivacyForm } from "@/components/sites/PrivacyForm";
import { useParams } from "next/navigation";

export default function PrivacySettingsPage() {
  const { siteId } = useParams();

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

      <PrivacyForm />
    </div>
  );
}
