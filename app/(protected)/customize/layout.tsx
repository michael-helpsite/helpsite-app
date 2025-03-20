"use client";

import ProtectedLayout from "@/components/protected-layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { name: "General", value: "general", path: "/settings/account" },
  { name: "Contact Form", value: "contact-form", path: "/settings/sites" },
  { name: "Privacy", value: "privacy", path: "/settings/billing" },
  { name: "Categories", value: "categories", path: "/settings/team" },
  { name: "Layout & HTML", value: "layout", path: "/settings/roles" },
  { name: "Redirects", value: "redirects", path: "/settings/roles" },
  { name: "API", value: "api", path: "/settings/roles" },
];

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const activeTab =
    tabs.find((tab) => pathname.startsWith(tab.path))?.value || tabs[0].value;

  return (
    <ProtectedLayout>
      <Header>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbPage>Customize</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </Header>

      <div className="flex min-h-screen w-full p-[40px]">
        <Tabs defaultValue={tabs[0].value} className="w-full">
          {/* Sidebar Tabs */}
          <TabsList>
            {tabs.map((tab) => (
              <Link key={tab.value} href={tab.path} passHref>
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className={`${
                    pathname.startsWith(tab.path)
                      ? "bg-gray-100 text-primary"
                      : ""
                  }`}
                >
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
