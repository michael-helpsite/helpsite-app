"use client";

import { createContext, useContext } from "react";

export type Site = {
  id: number;
  title: string;
};

const SiteContext = createContext<Site | null>(null);

export const useSite = () => {
  const context = useContext(SiteContext);
  if (!context)
    throw new Error("useSite must be used within SiteProvider");
  return context;
};

export const SiteProvider = ({
  value,
  children,
}: {
  value: Site;
  children: React.ReactNode;
}) => {
  return (
    <SiteContext.Provider value={value}>
      {children}
    </SiteContext.Provider>
  );
};
