"use client";

import { Loader2Icon, Mail } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useGetAccountPlan } from "@/hooks/accounts/useGetAccountPlan";
import { LoadingButton } from "@/components/loading-button";
import { renderErrorList } from "@/lib/formatter";
import { ToastAction } from "@/components/ui/toast";
import { useToast } from "@/hooks/use-toast";
import { useCreateStripeCheckoutSession } from "@/hooks/accounts/useCreateStripeCheckoutSession";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { Info } from "lucide-react";
import getStripe from "@/lib/get-stripe";
import { ErrorMessage } from "@/components/error-message";

export default function BillingPage() {
  const { toast } = useToast();
  const { data, isLoading, error } = useGetAccountPlan();

  const [htmlContent, setHtmlContent] = useState("");
  const [open, setOpen] = useState(false);

  const hasDowngradeBlocker = (
    name: string,
    data: { available_products: any[] },
  ): string => {
    const product = data.available_products.find((p) => p.name === name);

    if (!product) return "";

    const blockers = product.downgrade_blockers || [];

    return blockers.length > 0 ? product.blocking_reasons_html || "" : "";
  };

  const { mutate: manageBilling, isPending } = useCreateStripeCheckoutSession();

  const PlanActionButton = ({ data, productName }: any) => {
    const product = data.available_products.find(
      (p: any) => p.name === productName,
    );

    if (!product) return "";

    const handleChangePlan = async (priceId: any) => {
      manageBilling(
        { price_stripe_lookup_key: priceId },
        {
          onSuccess: async (response) => {
            // Redirect to Checkout.
            const stripe = await getStripe();
            const { error } = await stripe!.redirectToCheckout({
              // Make the id field from the Checkout Session creation API response
              // available to this file, so you can provide it as parameter here
              // instead of the {{CHECKOUT_SESSION_ID}} placeholder.
              sessionId: response.stripe_checkout_session_id,
            });
            // If `redirectToCheckout` fails due to a browser or network
            // error, display the localized error message to your customer
            // using `error.message`.
            toast({
              title: "Something went wrong",
              description: error.message,
              variant: "destructive",
              action: <ToastAction altText="Try again">Try again</ToastAction>,
            });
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
        },
      );
    };

    const handleDowngrade = (productName: any, priceId: any) => {
      const reasonsHtml = hasDowngradeBlocker(productName, data);
      if (reasonsHtml) {
        setHtmlContent(reasonsHtml);
        setOpen(true);
      } else {
        handleChangePlan(priceId);
      }
    };

    if (data.current_product.name === product.name) {
      if (!data.subscription && data.trial_period) {
        return (
          <LoadingButton
            disabled
            loading={isPending}
            className="w-full bg-white text-[#18181B] mt-4 shadow-none outline-none ring-0 focus-visible:ring-0"
          >
            Current plan after trial
          </LoadingButton>
        );
      }

      return (
        <LoadingButton
          disabled
          loading={isPending}
          className="w-full bg-white text-[#18181B] mt-4 shadow-none outline-none ring-0 focus-visible:ring-0"
        >
          Current plan
        </LoadingButton>
      );
    }

    if (data.subscription) {
      const blockers =
        data.available_products.find((p: any) => p.name === product.name)
          ?.downgrade_blockers ?? [];

      if (blockers.length > 0) {
        return (
          <LoadingButton
            loading={isPending}
            onClick={() =>
              handleDowngrade(product.name, product.stripe_lookup_key)
            }
            className="w-full bg-[#3B82F6] text-white mt-4 hover:bg-blue-700"
          >
            Downgrade
          </LoadingButton>
        );
      }

      return (
        <LoadingButton
          loading={isPending}
          onClick={() => handleChangePlan(product.stripe_lookup_key)}
          className="w-full bg-[#3B82F6] text-white mt-4 hover:bg-blue-700"
        >
          Change to this plan
        </LoadingButton>
      );
    }

    return (
      <LoadingButton
        loading={isPending}
        onClick={() => handleChangePlan(product.stripe_lookup_key)}
        className="w-full bg-[#3B82F6] text-white mt-4 hover:bg-blue-700"
      >
        Choose this plan
      </LoadingButton>
    );
  };

  if (error) return <ErrorMessage error={error} resource="plans" />;

  return (
    <div className="max-w-full space-y-8">
      {isLoading ? (
        <Loader2Icon className="animate-spin" />
      ) : (
        <div>
          {data.trial_text && (
            <Alert className="mb-6 border border-yellow-400 bg-yellow-50 text-yellow-700 text-[12px] leading-none font-normal">
              <Info className="h-4 w-4 text-yellow-700" />
              <AlertTitle className="text-sm">
                <div
                  className="prose prose-sm text-yellow-700"
                  dangerouslySetInnerHTML={{ __html: data.trial_text }}
                />
              </AlertTitle>
            </Alert>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="rounded-lg shadow-none">
              <CardHeader className="space-y-2">
                <Image
                  src="/images/icons/blue-star.svg"
                  alt="HelpSite Logo"
                  width={49.8}
                  height={49.8}
                />
                <h2 className="text-2xl font-medium">Free</h2>
                <div className="flex items-start gap-2">
                  <div className="text-[48px] font-medium text-[#18181B] leading-[48px] font-sans">
                    $0
                  </div>

                  <div className="flex flex-col leading-normal">
                    <div className="text-[16px] font-medium text-[#18181B] leading-[24px] font-sans">
                      &nbsp;
                    </div>
                    <div className="text-[12px] font-normal text-[#71717A] leading-[16px] font-sans">
                      /per month
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-700">For solo entrepreneurs</p>
              </CardHeader>
              <Separator />
              <CardContent className="h-[350px] flex flex-col justify-between px-[32px] py-[20px]">
                <ul className="space-y-2 flex-1">
                  <li className="flex items-center text-sm text-gray-900">
                    25 Articles
                  </li>
                  <li className="flex items-center text-sm text-gray-900">
                    1 Team Members
                  </li>
                  <li className="flex items-center text-sm text-gray-900">
                    1 Site
                  </li>
                  <li className="flex items-center text-sm text-gray-900">
                    <Image
                      src="/images/icons/check-circle-blue.svg"
                      alt="HelpSite Logo"
                      width={17.778}
                      height={17.778}
                      className="mr-1"
                    />
                    Custom Domain & SSL
                  </li>
                </ul>
                <PlanActionButton data={data} productName={"Free"} />
              </CardContent>
            </Card>

            {/* Standard */}
            <Card className="rounded-lg shadow-none">
              <CardHeader className="space-y-2">
                <Image
                  src="/images/icons/blue-star.svg"
                  alt="HelpSite Logo"
                  width={49.8}
                  height={49.8}
                />
                <h2 className="text-2xl font-medium">Standard</h2>
                <div className="flex items-start gap-2">
                  <div className="text-[48px] font-medium text-[#18181B] leading-[48px] font-sans">
                    $14
                  </div>

                  <div className="flex flex-col leading-normal">
                    <div className="text-[16px] font-medium text-[#18181B] leading-[24px] font-sans">
                      .99
                    </div>
                    <div className="text-[12px] font-normal text-[#71717A] leading-[16px] font-sans">
                      /per month
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-700">As your business scales</p>
              </CardHeader>
              <Separator />
              <CardContent className="h-[350px] flex flex-col justify-between px-[32px] py-[20px]">
                <ul className="space-y-2 flex-1">
                  <li className="flex items-center text-sm text-gray-900">
                    250 Articles
                  </li>
                  <li className="flex items-center text-sm text-gray-900">
                    5 Team Members
                  </li>
                  <li className="flex items-center text-sm text-gray-900">
                    2 Sites
                  </li>
                  <li className="flex items-center text-sm text-gray-900">
                    <Image
                      src="/images/icons/check-circle-blue.svg"
                      alt="HelpSite Logo"
                      width={17.778}
                      height={17.778}
                      className="mr-1"
                    />
                    Custom Domain & SSL
                  </li>
                  <li className="flex items-center text-sm text-gray-900">
                    <Image
                      src="/images/icons/check-circle-blue.svg"
                      alt="HelpSite Logo"
                      width={17.778}
                      height={17.778}
                      className="mr-1"
                    />
                    Remove HelpSite Branding
                  </li>
                </ul>
                <PlanActionButton data={data} productName={"Standard"} />
              </CardContent>
            </Card>

            <Card
              className="bg-[#1E40AF] rounded-lg shadow-none bg-no-repeat bg-cover bg-center text-white"
              style={{
                backgroundImage: "url('/images/sections/gold-plan-bg.png')",
              }}
            >
              <CardHeader className="space-y-2">
                <Image
                  src="/images/icons/circle-union.svg"
                  alt="HelpSite Logo"
                  width={49.8}
                  height={49.8}
                />
                <h2 className="text-2xl font-medium">Gold</h2>
                <div className="flex items-start gap-2">
                  <div className="text-[48px] font-medium text-white leading-[48px] font-sans">
                    $49
                  </div>

                  <div className="flex flex-col leading-normal">
                    <div className="text-[16px] font-medium text-white leading-[24px] font-sans">
                      .99
                    </div>
                    <div className="text-[12px] font-normal text-white leading-[16px] font-sans">
                      /per month
                    </div>
                  </div>
                </div>
                <p className="text-sm">For larger businesses</p>
              </CardHeader>
              <CardContent className="h-[350px] flex flex-col justify-between px-[32px] py-[20px]">
                <ul className="space-y-2">
                  <li className="flex items-center text-sm">2,500 Articles</li>
                  <li className="flex items-center text-sm">50 Team Members</li>
                  <li className="flex items-center text-sm">5 Sites</li>
                  <li className="flex items-center text-sm">
                    <Image
                      src="/images/icons/check-circle-white.svg"
                      alt="HelpSite Logo"
                      width={17.778}
                      height={17.778}
                      className="mr-1"
                    />
                    Custom Domain & SSL
                  </li>
                  <li className="flex items-center text-sm">
                    <Image
                      src="/images/icons/check-circle-white.svg"
                      alt="HelpSite Logo"
                      width={17.778}
                      height={17.778}
                      className="mr-1"
                    />
                    Remove HelpSite Branding
                  </li>
                  <li className="flex items-center text-sm">
                    <Image
                      src="/images/icons/check-circle-white.svg"
                      alt="HelpSite Logo"
                      width={17.778}
                      height={17.778}
                      className="mr-1"
                    />
                    Custom HTML/CSS
                  </li>
                  <li className="flex items-center text-sm">
                    <Image
                      src="/images/icons/check-circle-white.svg"
                      alt="HelpSite Logo"
                      width={17.778}
                      height={17.778}
                      className="mr-1"
                    />
                    Private/Internal KB
                  </li>
                  <li className="flex items-center text-sm">
                    <Image
                      src="/images/icons/check-circle-white.svg"
                      alt="HelpSite Logo"
                      width={17.778}
                      height={17.778}
                      className="mr-1"
                    />
                    Custom Redirects
                  </li>
                </ul>
                <PlanActionButton data={data} productName={"Gold"} />
              </CardContent>
            </Card>

            {/* Plus */}
            <Card className="bg-[#FAFAFA] rounded-lg shadow-none">
              <CardHeader className="space-y-2">
                <Image
                  src="/images/icons/circle-union.svg"
                  alt="HelpSite Logo"
                  width={49.8}
                  height={49.8}
                />
                <h2 className="text-2xl font-medium">Plus</h2>
                <div className="flex items-start gap-2">
                  <div className="text-[48px] font-medium text-[#18181B] leading-[48px] font-sans">
                    $99
                  </div>

                  <div className="flex flex-col leading-normal">
                    <div className="text-[16px] font-medium text-[#18181B] leading-[24px] font-sans">
                      .99
                    </div>
                    <div className="text-[12px] font-normal text-[#71717A] leading-[16px] font-sans">
                      /per month
                    </div>
                  </div>
                </div>
                <p className="text-sm">For more complex businesses</p>
              </CardHeader>
              <Separator />
              <CardContent className="h-[350px] flex flex-col justify-between px-[32px] py-[20px]">
                <ul className="space-y-2">
                  <li className="flex items-center text-sm">10,000 Articles</li>
                  <li className="flex items-center text-sm">
                    250 Team Members
                  </li>
                  <li className="flex items-center text-sm">25 Sites</li>
                  <li className="flex items-center text-sm">
                    <Image
                      src="/images/icons/check-circle-blue.svg"
                      alt="HelpSite Logo"
                      width={17.778}
                      height={17.778}
                      className="mr-1"
                    />
                    Custom Domain & SSL
                  </li>
                  <li className="flex items-center text-sm">
                    <Image
                      src="/images/icons/check-circle-blue.svg"
                      alt="HelpSite Logo"
                      width={17.778}
                      height={17.778}
                      className="mr-1"
                    />
                    Remove HelpSite Branding
                  </li>
                  <li className="flex items-center text-sm">
                    <Image
                      src="/images/icons/check-circle-blue.svg"
                      alt="HelpSite Logo"
                      width={17.778}
                      height={17.778}
                      className="mr-1"
                    />
                    Custom HTML/CSS
                  </li>
                  <li className="flex items-center text-sm">
                    <Image
                      src="/images/icons/check-circle-blue.svg"
                      alt="HelpSite Logo"
                      width={17.778}
                      height={17.778}
                      className="mr-1"
                    />
                    Private/Internal KB
                  </li>
                  <li className="flex items-center text-sm">
                    <Image
                      src="/images/icons/check-circle-blue.svg"
                      alt="HelpSite Logo"
                      width={17.778}
                      height={17.778}
                      className="mr-1"
                    />
                    Custom Roles/Permissions
                  </li>
                  <li className="flex items-center text-sm">
                    <Image
                      src="/images/icons/check-circle-blue.svg"
                      alt="HelpSite Logo"
                      width={17.778}
                      height={17.778}
                      className="mr-1"
                    />
                    Custom Redirects
                  </li>
                </ul>
                <PlanActionButton data={data} productName={"Plus"} />
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      <div className="text-[#71717A] text-center text-lg font-medium leading-[28px] font-sans">
        <p>Save 10% by paying annually!</p>
      </div>

      <div className="border rounded-md border-[#E4E4E7] border-solid w-full">
        <div className="flex flex-col md:flex-row">
          {/* Left (Plan Summary) */}
          <div className="flex gap-4 w-full md:w-[394px] border-b md:border-b-0 md:border-r border-[#E4E4E7] p-6 items-center">
            <div className="shrink-0">
              <Image
                src="/images/icons/enterprise.svg"
                alt="Enterprise"
                width={49}
                height={49}
              />
            </div>
            <div>
              <h2 className="text-[24px] md:text-[30px] leading-[32px] md:leading-[36px] font-normal text-[#101828] font-sans">
                Enterprise
              </h2>
              <p className="text-sm text-[#18181B]">
                For companies of 1,000+ seeking custom solutions and
                personalized support.
              </p>
            </div>
          </div>

          {/* Right (Features + CTA) */}
          <div className="flex flex-col md:flex-1 px-6 py-6">
            <div className="flex flex-wrap gap-6 text-sm text-gray-700">
              <div className="space-y-3 min-w-[150px]">
                <p>Unlimited Articles</p>
                <p>Unlimited Team Members</p>
                <p>Unlimited Sites</p>
              </div>

              <div className="space-y-3 min-w-[200px]">
                <p className="flex items-center">
                  <Image
                    src="/images/icons/check-circle-blue.svg"
                    alt="Check"
                    width={18}
                    height={18}
                    className="mr-2"
                  />
                  Prioritized Support
                </p>
                <p className="flex items-center">
                  <Image
                    src="/images/icons/check-circle-blue.svg"
                    alt="Check"
                    width={18}
                    height={18}
                    className="mr-2"
                  />
                  Feature Requests
                </p>
                <p className="flex items-center">
                  <Image
                    src="/images/icons/check-circle-blue.svg"
                    alt="Check"
                    width={18}
                    height={18}
                    className="mr-2"
                  />
                  Concierge Onboarding
                </p>
              </div>

              <div className="space-y-3 min-w-[200px]">
                <p className="flex items-center">
                  <Image
                    src="/images/icons/check-circle-blue.svg"
                    alt="Check"
                    width={18}
                    height={18}
                    className="mr-2"
                  />
                  Advanced Customizations
                </p>
                <p className="flex items-center">
                  <Image
                    src="/images/icons/check-circle-blue.svg"
                    alt="Check"
                    width={18}
                    height={18}
                    className="mr-2"
                  />
                  Uptime/Reliability SLA
                </p>
                <p className="flex items-center">
                  <Image
                    src="/images/icons/check-circle-blue.svg"
                    alt="Check"
                    width={18}
                    height={18}
                    className="mr-2"
                  />
                  API Access
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-6">
              <a
                href="mailto:info@helpsite.com?Subject=Enterprise%20Plan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact us about the Enterprise Plan"
              >
                <Button className="bg-[#F4F4F5] text-gray-900 hover:bg-[#E4E4E7] transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-300 flex items-center px-4 py-2 rounded-md">
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Us
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>

      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Unable to Downgrade</AlertDialogTitle>
            <AlertDialogDescription
              className="text-[15px]"
              dangerouslySetInnerHTML={{ __html: htmlContent }}
            />
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setOpen(false)}>
              OK
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
