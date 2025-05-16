"use client";

import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";
import Image from "next/image";

interface ResetPageProps {
  reset: () => void;
}

export function ResetPage({ reset }: ResetPageProps) {
  return (
    <div className="bg-white min-h-screen flex flex-col">
      <header className="container mx-auto pt-10">
        <div className="flex justify-center lg:justify-start items-center">
          <Image
            src="/images/logos/helpsite-logo.svg"
            alt="HelpSite"
            width={94}
            height={24}
            priority
          />
        </div>
      </header>

      <main className="container mx-auto px-4 lg:px-0 flex flex-1 flex-col lg:flex-row items-center justify-between py-12 gap-8">
        <div className="flex flex-col items-start text-left max-w-xl space-y-4">
          <h1 className="text-[48px] leading-[48px] font-medium text-[color:var(--HelpSite-foreground,#18181B)] mb-3">
            You do not have permission to view this page
          </h1>
          <p className="text-[24px] leading-[32px] font-normal text-[color:var(--HelpSite-foreground,#18181B)] mb-3">
            It looks like the page you’re trying to access is missing.
          </p>
          <p className="text-base leading-none font-normal text-[color:var(--HelpSite-foreground,#18181B)] pb-6">
            Error 403
          </p>
          <Button onClick={reset} className="mt-4">
            Try Again
          </Button>
        </div>

        <div className="flex justify-center items-center">
          <Image
            src="/images/sections/error-cat.png"
            alt="Cat"
            width={480}
            height={480}
            className="max-w-full h-auto aspect-square object-contain"
            priority
          />
        </div>
      </main>
    </div>
  );
}
