"use client";

import Image from "next/image";
import SiteForm from "@/components/sites/site-form";

export default function OnboardingPage() {
  return (
    <div className="max-w-2xl mx-auto py-12 px-6">
      {/* Logo (Replace with your actual logo) */}
      <div className="flex justify-center mb-6">
        <Image
          src="/images/logos/helpsite-logo.svg"
          alt="Logo"
          width={94}
          height={24}
        />
      </div>

      {/* Welcome Alert */}
      <div className="rounded-lg border border-blue-400 bg-blue-50 p-4 mb-8">
        <span className="text-blue-700 text-base font-medium flex items-center gap-2">
          👋 Welcome!
        </span>
        <p className="text-blue-700 text-sm mt-1">
          You’ve signed up successfully!
        </p>
      </div>

      {/* Form Component */}
      <SiteForm />
    </div>
  );
}
