"use client";

import "./globals.css";
import ReactQueryProvider from "@/providers/react-query-provider";
import { PostHogProvider } from "@/providers/post-hog-provider";
import { Provider as RollbarProvider } from "@rollbar/react";
import { clientConfig } from "@/lib/rollbar";
import { SessionProvider } from "next-auth/react";
import { Toaster } from "@/components/ui/toaster";
import { inter, public_sans } from "@/app/fonts";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${public_sans.variable}`}>
      <body>
        <SessionProvider>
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
