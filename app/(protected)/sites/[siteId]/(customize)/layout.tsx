"use client";

import ProtectedLayout from "@/components/protected-layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/header";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { siteId } = useParams();
  const tabs = [
    { name: "General", value: "home", path: `/sites/${siteId}/edit` },
    {
      name: "Contact Form",
      value: "sites",
      path: `/sites/${siteId}/contact-form`,
    },
    { name: "Privacy", value: "billing", path: `/sites/${siteId}/privacy` },
    { name: "Categories", value: "team", path: `/sites/${siteId}/categories` },
    {
      name: "Layout & HTML",
      value: "layout",
      path: `/sites/${siteId}/templates/layout`,
    },
    {
      name: "Redirects",
      value: "redirects",
      path: `/sites/${siteId}/redirects`,
    },
    { name: "API", value: "api-keys", path: `/sites/${siteId}/api_keys` },
  ];

  const pathname = usePathname();
  const activeTab =
    tabs.find((tab) => pathname.startsWith(tab.path))?.value || tabs[0].value;

  return (
    <ProtectedLayout>
      <div className="sticky top-0 z-50 bg-white">
        <Header>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbPage>Customize</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Header>
      </div>

      <div className="flex min-h-screen w-full p-[40px]">
        <Tabs defaultValue={activeTab} className="w-full">
          {/* Sidebar Tabs */}
          <TabsList>
            {tabs.map((tab) => (
              <Link key={tab.value} href={tab.path} passHref>
                <TabsTrigger key={tab.value} value={tab.value}>
                  {tab.name}
                </TabsTrigger>
              </Link>
            ))}
          </TabsList>

          {/* Content Area */}
          <div className="w-full pt-[24px]">
            {tabs.map((tab) => (
              <TabsContent key={tab.value} value={tab.value} className="w-full">
                {children}
              </TabsContent>
            ))}
          </div>
        </Tabs>
      </div>
    </ProtectedLayout>
  );
}
