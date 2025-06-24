"use client";

import "./globals.css";
import ReactQueryProvider from "@/providers/react-query-provider";
import { PostHogProvider } from "@/providers/post-hog-provider";
import { Provider as RollbarProvider } from "@rollbar/react";
import { clientConfig } from "@/lib/rollbar";
import { SessionProvider, useSession } from "next-auth/react";
import { Toaster } from "@/components/ui/toaster";
import { inter, public_sans } from "@/app/fonts";
import { useEffect } from "react";

function SessionExtender() {
  const { update } = useSession();

  useEffect(() => {
    const interval = setInterval(
      () => {
        update(); // Extend client session (re-fetch from server)
      },
      1000 * 60 * 60,
    ); // every hour

    return () => clearInterval(interval);
  }, [update]);

  return null;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${public_sans.variable}`}>
      <body>
        <SessionProvider>
          <SessionExtender />
          <RollbarProvider config={clientConfig}>
            <ReactQueryProvider>
              <PostHogProvider>{children}</PostHogProvider>
            </ReactQueryProvider>
          </RollbarProvider>
        </SessionProvider>
        <Toaster />
      </body>
    </html>
  );
}
