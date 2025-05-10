"use client";

import { AlertTriangle } from "lucide-react";
import { AxiosError } from "axios";
import { Button } from "@/components/ui/button";

type FullPageErrorProps = {
  error: unknown;
  resource?: string;
  onRetry?: () => void;
};

export function ErrorMessage({
  error,
  resource = "data",
  onRetry,
}: FullPageErrorProps) {
  let message = `Something went wrong while loading ${resource}.`;

  if (
    error &&
    typeof error === "object" &&
    "name" in error &&
    error.name === "AxiosError"
  ) {
    const axiosError = error as AxiosError;
    const status = axiosError.response?.status;

    if (status === 404) {
      message = `No ${resource} found.`;
    } else if (status === 401 || status === 403) {
      message = `You're not authorized to access this ${resource}.`;
    } else if (status === 500) {
      message = `Server error occurred while loading ${resource}.`;
    }
  }

  if (process.env.NODE_ENV === "development") {
    console.error(`Error loading ${resource}:`, error);
  }

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-muted px-6 text-center">
      <AlertTriangle className="mb-4 h-12 w-12 text-destructive" />
      <h1 className="mb-2 text-2xl font-bold">Oops! Something went wrong</h1>
      <p className="mb-6 text-muted-foreground">{message}</p>
      {onRetry && (
        <Button variant="default" onClick={onRetry}>
          Retry
        </Button>
      )}
    </div>
  );
}
