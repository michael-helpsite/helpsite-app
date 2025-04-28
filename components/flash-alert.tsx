"use client";

import { Alert, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, CircleFadingArrowUpIcon } from "lucide-react";

interface SessionData {
  flashMessage: string | null;
  flashType: "alert" | "notice" | null;
}

interface FlashAlertProps {
  flashData: SessionData;
}

export function FlashAlert({ flashData }: FlashAlertProps) {
  const { flashMessage, flashType } = flashData;

  if (!flashMessage || !flashType) return null;

  const isNotice = flashType === "notice";

  return (
    <Alert
      className={
        isNotice
          ? "flex items-center space-x-2 mt-5 bg-blue-500/10 dark:bg-blue-600/30 border-none"
          : "flex items-center space-x-2 mt-5 [&>svg]:top-3"
      }
      variant={isNotice ? undefined : "destructive"}
    >
      {isNotice ? (
        <CircleFadingArrowUpIcon className="h-4 w-4 flex-shrink-0 self-center !text-blue-500" />
      ) : (
        <AlertCircle className="h-4 w-4 flex-shrink-0 self-center" />
      )}
      <AlertTitle className="flex-1">{flashMessage}</AlertTitle>
    </Alert>
  );
}
