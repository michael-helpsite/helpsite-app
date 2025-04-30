"use client";

import { useEffect } from "react";
import { ResetPage } from "@/components/reset-page";
import { useRollbar } from "@rollbar/react";

interface ErrorProps {
  error: Error;
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  const rollbar = useRollbar();

  useEffect(() => {
    rollbar?.error?.(error);
  }, [error, rollbar]);

  return <ResetPage reset={reset} />;
}
