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
import { usePathname } from "next/navigation";
import { useCreateStripeBillingPortal } from "@/hooks/accounts/useCreateStripeBillingPortal";
import { LoadingButton } from "@/components/loading-button";
import { useToast } from "@/hooks/use-toast";
import { ToastAction } from "@/components/ui/toast";
import { renderErrorList } from "@/lib/formatter";

const tabs = [
  { name: "My Account", value: "home", path: "/settings/account" },
  { name: "Sites", value: "sites", path: "/settings/sites" },
  { name: "Plan & Billing", value: "billing", path: "/settings/billing" },
  { name: "Team", value: "team", path: "/settings/team" },
  { name: "Roles", value: "roles", path: "/settings/roles" },
];

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { toast } = useToast();
  const pathname = usePathname();
  const activeTab =
    tabs.find((tab) => pathname.startsWith(tab.path))?.value || tabs[0].value;

  const { mutate: manageBilling, isPending } = useCreateStripeBillingPortal();

  const onUpdatePaymentDetailsClick = () => {
    manageBilling(undefined, {
      onSuccess: (response) => {
        window.location.href = response.portal_session_url;
      },
      onError: (error) => {
        // @ts-ignore
        const { errors } = error?.response?.data;
        toast({
          title: "Something went wrong",
          description:
            Array.isArray(errors) && errors.length > 0
              ? renderErrorList(errors)
              : "Error",
          variant: "destructive",
          action: <ToastAction altText="Try again">Try again</ToastAction>,
        });
      },
    });
  };

  return (
    <ProtectedLayout>
      <div className="sticky top-0 z-50 bg-white">
        <Header>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbPage>Settings</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Header>
      </div>

      <div className="flex min-h-screen w-full p-[40px]">
        <Tabs defaultValue={activeTab} className="w-full">
          <div className="flex justify-between items-end">
            <TabsList>
              {tabs.map((tab) => (
                <Link key={tab.value} href={tab.path} passHref>
                  <TabsTrigger key={tab.value} value={tab.value}>
                    {tab.name}
                  </TabsTrigger>
                </Link>
              ))}
            </TabsList>
            {activeTab == "billing" && (
              <LoadingButton
                className="bg-[#3B82F6] text-white mt-4 hover:bg-blue-700"
                onClick={onUpdatePaymentDetailsClick}
                loading={isPending}
              >
                Update Payment Details
              </LoadingButton>
            )}
          </div>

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
