"use client";

import SiteForm from "@/components/sites/site-form";

export default function NewSitePage() {
  return (
    <div className="max-w-4xl pace-y-6 mb-4">
      <div className="space-y-2">
        <h1 className="text-[18px] leading-[28px] font-medium text-[#18181B]">
          Create a knowledge base site
        </h1>
      </div>

      <SiteForm />
    </div>
  );
}
