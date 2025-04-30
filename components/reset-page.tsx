"use client";

import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";

interface ResetPageProps {
  reset: () => void;
}

export function ResetPage({ reset }: ResetPageProps) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="max-w-md w-full space-y-4">
        <Alert variant="destructive">
          <Terminal className="h-4 w-4" />
          <AlertTitle>Oops! Something went wrong.</AlertTitle>
          <AlertDescription>
            We’ve encountered an unexpected error. Please try again.
          </AlertDescription>
        </Alert>
        <div className="flex justify-end">
          <Button onClick={reset}>Try Again</Button>
        </div>
      </div>
    </div>
  );
}
