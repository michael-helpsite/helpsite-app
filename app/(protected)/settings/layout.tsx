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
import { getSession } from "next-auth/react";
import { useEffect, useState } from "react";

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
  const [hasStripeCustomer, setHasStripeCustomer] = useState(false);

  const { mutate: manageBilling, isPending } = useCreateStripeBillingPortal();

  useEffect(() => {
    const checkCustomerId = async () => {
      const session = await getSession();
      // @ts-ignore
      setHasStripeCustomer(!!session?.stripe_customer_id);
    };

    checkCustomerId();
  }, []);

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
          description: renderErrorList(errors),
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

      <div className="flex min-h-screen w-full p-4 md:p-10">
        <Tabs defaultValue={activeTab} className="w-full">
          <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-end">
            <div className="overflow-x-auto whitespace-nowrap">
              <TabsList className="inline-flex gap-2">
                {tabs.map((tab) => (
                  <Link key={tab.value} href={tab.path} passHref>
                    <TabsTrigger
                      value={tab.value}
                      className="whitespace-nowrap flex-shrink-0 min-w-fit"
                    >
                      {tab.name}
                    </TabsTrigger>
                  </Link>
                ))}
              </TabsList>
            </div>

            {activeTab === "billing" && hasStripeCustomer && (
              <div className="self-start md:self-auto">
                <LoadingButton
                  className="bg-[#3B82F6] text-white hover:bg-blue-700"
                  onClick={onUpdatePaymentDetailsClick}
                  loading={isPending}
                >
                  Update Payment Details
                </LoadingButton>
              </div>
            )}
          </div>

          <div className="w-full pt-6">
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
