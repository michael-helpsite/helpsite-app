"use client";

import { useEffect } from "react";
import { ResetPage } from "@/components/reset-page";
import { useRollbar } from "@rollbar/react";
import { Provider as RollbarProvider } from "@rollbar/react";
import { clientConfig } from "@/lib/rollbar";

interface ErrorProps {
  error: Error;
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  const rollbar = useRollbar();

  useEffect(() => {
    rollbar?.error?.(error);
  }, [error, rollbar]);

  return (
    <RollbarProvider config={clientConfig}>
      <ResetPage reset={reset} />
    </RollbarProvider>
  );
}
