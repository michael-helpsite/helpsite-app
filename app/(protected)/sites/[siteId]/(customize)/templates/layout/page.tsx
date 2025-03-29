"use client";

import { Alert, AlertDescription } from "@/components/ui/alert";
import Link from "next/link";

export default function CustomizeLayoutPage() {
  return (
    <div className="max-w-full space-y-6">
      <div className="space-y-2">
        <h1 className="text-[18px] leading-[28px] font-medium text-[#18181B]">
          Customize Layout & HTML
        </h1>
        <p className="text-sm text-[#71717A] leading-[20px]">
          Need help?{" "}
          <a
            href="mailto:info@helpsite.com"
            className="text-blue-600 underline"
          >
            info@helpsite.com
          </a>{" "}
          ·{" "}
          <Link
            href="https://help.helpsite.com/articles/6-custom-htmlcss"
            target="_blank"
            className="text-blue-600 underline"
          >
            Documentation
          </Link>{" "}
          ·{" "}
          <Link
            href="https://shopify.github.io/liquid/basics/introduction/"
            target="_blank"
            className="text-blue-600 underline"
          >
            Liquid
          </Link>
        </p>
      </div>

      <Alert className="bg-blue-50 border border-blue-400 text-blue-700">
        <AlertDescription>
          You are able to use this feature during your 30 day free trial.
          Upgrade to the Gold plan if you'd like your Layout/HTML to stick
          around beyond that time.
        </AlertDescription>
      </Alert>
    </div>
  );
}
