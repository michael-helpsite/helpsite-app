"use client";

import { createContext, useContext } from "react";

export type Account = {
  id: number;
  status: string;
};

const AccountContext = createContext<Account | null>(null);

export const useAccount = () => {
  const context = useContext(AccountContext);
  if (!context)
    throw new Error("useAccount must be used within AccountProvider");
  return context;
};

export const AccountProvider = ({
  value,
  children,
}: {
  value: Account;
  children: React.ReactNode;
}) => {
  return (
    <AccountContext.Provider value={value}>{children}</AccountContext.Provider>
  );
};
