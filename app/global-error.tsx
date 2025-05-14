"use client";

import { useEffect } from "react";
import Rollbar from "rollbar";
import { clientConfig } from "@/lib/rollbar";
import { ResetPage } from "@/components/reset-page";

interface GlobalErrorProps {
  error: Error;
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    if (clientConfig) {
      const rollbar = new Rollbar(clientConfig);
      rollbar.error(error);
    } else {
      console.error("Captured error:", error); // fallback for non-production
    }
  }, [error]);

  return (
    <html>
      <body>
        <ResetPage reset={reset} />
      </body>
    </html>
  );
}
