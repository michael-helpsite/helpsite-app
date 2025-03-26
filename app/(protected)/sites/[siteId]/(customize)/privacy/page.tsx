"use client";

import { PrivacyForm } from "@/components/sites/PrivacyForm";

export default function PrivacySettingsPage() {
    return (
        <div className="max-w-4xl space-y-6">
            <div className="space-y-2">
                <h1 className="text-[18px] leading-[28px] font-medium text-[#18181B]">
                    Privacy Settings
                </h1>
                <p className="text-sm leading-[20px] text-[#71717A]">
                    Choose a privacy setting to determine who can view your knowledge base.{' '}
                    <a
                        href="https://help.helpsite.com/articles/7914-privacy-settings"
                        className="text-[#3B82F6]"
                    >
                        Learn more about these options.
                    </a>
                </p>
            </div>

            <PrivacyForm />
        </div>
    );
}
