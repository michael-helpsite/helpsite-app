import { Suspense } from "react";

export const metadata = {
  title: "Change Password | HelpSite",
  description: "Sign in to your HelpSite account",
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>;
}
