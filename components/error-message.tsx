"use client";

import { AxiosError } from "axios";
import Image from "next/image";
import { Button } from "@/components/ui/button";

type FullPageErrorProps = {
  error: unknown;
  resource?: string;
  onRetry?: () => void;
};

export function ErrorMessage({ error, onRetry }: FullPageErrorProps) {
  let status: number | undefined;

  if (
    error &&
    typeof error === "object" &&
    "name" in error &&
    error.name === "AxiosError"
  ) {
    const axiosError = error as AxiosError;
    status = axiosError?.response?.status;
  }

  const title =
    status === 403
      ? "You do not have permission to view this page"
      : status === 404
        ? "Page not found"
        : "Something went wrong";

  const subtitle =
    status === 403
      ? "It looks like the page you’re trying to access is missing."
      : status === 404
        ? "We couldn’t find the page you were looking for."
        : "We're sorry for the inconvenience.";

  const code = status ?? "Unknown";

  return (
    <main className="min-h-screen container mx-auto px-8 flex flex-1 flex-col lg:flex-row items-center justify-between py-12 gap-8">
      <div className="flex flex-col items-start text-left max-w-xl space-y-4">
        <h1 className="text-[48px] leading-[48px] font-medium text-[color:var(--HelpSite-foreground,#18181B)] mb-3">
          {title}
        </h1>
        <p className="text-[24px] leading-[32px] font-normal text-[color:var(--HelpSite-foreground,#18181B)] mb-3">
          {subtitle}
        </p>
        <p className="text-base leading-none font-normal text-[color:var(--HelpSite-foreground,#18181B)] pb-6">
          Error {code}
        </p>
        <Button onClick={onRetry} className="mt-4">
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
  );
}
