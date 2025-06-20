"use client";

import { ReactNode } from "react";
import { notFound } from "next/navigation";
import { Loader2Icon } from "lucide-react";
import { AccountProvider } from "@/app/context/account-context";
import { useGetAccount } from "@/hooks/accounts/useGetAccount";
import Disabled from "@/components/disabled";

export default function AccountLayout({ children }: { children: ReactNode }) {
  const { data: account, isLoading, error } = useGetAccount();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[300px]">
        <Loader2Icon className="w-5 h-5 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!account || error) return notFound();

  if (account.status == "disabled") {
    return <Disabled />;
  }

  return <AccountProvider value={account}>{children}</AccountProvider>;
}
