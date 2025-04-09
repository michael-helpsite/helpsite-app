"use client";

import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { DataTable } from "@/components/data-table";
import { columns } from "./columns";

export default function BillingPage() {
  return (
    <div className="max-w-full space-y-8">
      {/* Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Free */}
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
            <Button className="w-full bg-blue-600 text-white mt-4 hover:bg-blue-700">
              Downgrade
            </Button>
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
            <Button className="w-full bg-blue-600 text-white mt-4 hover:bg-blue-700">
              Downgrade
            </Button>
          </CardContent>
        </Card>

        {/* Gold */}
        <Card className="bg-white rounded-lg shadow-none">
          <CardHeader className="space-y-2">
            <Image
              src="/images/icons/circle-union.svg"
              alt="HelpSite Logo"
              width={49.8}
              height={49.8}
            />
            <h2 className="text-2xl font-medium">Gold</h2>
            <div className="flex items-start gap-2">
              <div className="text-[48px] font-medium text-[#18181B] leading-[48px] font-sans">
                $49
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
            <p className="text-sm">For larger businesses</p>
          </CardHeader>
          <Separator />
          <CardContent className="h-[350px] flex flex-col justify-between px-[32px] py-[20px]">
            <ul className="space-y-2">
              <li className="flex items-center text-sm">2,500 Articles</li>
              <li className="flex items-center text-sm">50 Team Members</li>
              <li className="flex items-center text-sm">5 Sites</li>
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
                Custom Redirects
              </li>
            </ul>
            <Button className="w-full bg-blue-600 text-white mt-4 hover:bg-blue-700">
              Downgrade
            </Button>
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
              <li className="flex items-center text-sm">250 Team Members</li>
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
            <Button className="w-full bg-[#FAFAFA] text-[#18181B] border-none shadow-none">
              Current Plan
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="text-[#71717A] text-center text-lg font-medium leading-[28px] font-sans">
        <p>Save 10 by paying annually!</p>
      </div>

      {/* Enterprise Section */}
      <div className="border rounded-[3.556px] border-[#E4E4E7] border-solid">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex flex-row gap-4 w-[394px] mb-6 md:mb-0 border-[#E4E4E7] border-r p-[24px] items-center">
            <div className="shrink-0">
              <Image
                src="/images/icons/enterprise.svg"
                alt="HelpSite Logo"
                width={49}
                height={49}
              />
            </div>
            <div>
              <h2 className="text-[30px] leading-[36px] font-normal text-[#101828] font-sans">
                Enterprise
              </h2>
              <p className="text-sm text-[#18181B]">
                For companies of 1,000+ seeking custom solutions and
                personalized support.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-gray-700">
            <div className="space-y-3">
              <p>Unlimited Articles</p>
              <p>Unlimited Team Members</p>
              <p>Unlimited Sites</p>
            </div>
            <div className="space-y-3">
              <p className="flex items-center">
                <Image
                  src="/images/icons/check-circle-blue.svg"
                  alt="HelpSite Logo"
                  width={17.778}
                  height={17.778}
                  className="mr-1"
                />
                Prioritized Support
              </p>
              <p className="flex items-center">
                <Image
                  src="/images/icons/check-circle-blue.svg"
                  alt="HelpSite Logo"
                  width={17.778}
                  height={17.778}
                  className="mr-1"
                />
                Feature Requests
              </p>
              <p className="flex items-center">
                <Image
                  src="/images/icons/check-circle-blue.svg"
                  alt="HelpSite Logo"
                  width={17.778}
                  height={17.778}
                  className="mr-1"
                />
                Concierge Onboarding
              </p>
            </div>
            <div className="space-y-3">
              <p className="flex items-center">
                <Image
                  src="/images/icons/check-circle-blue.svg"
                  alt="HelpSite Logo"
                  width={17.778}
                  height={17.778}
                  className="mr-1"
                />
                Advanced Customizations
              </p>
              <p className="flex items-center">
                <Image
                  src="/images/icons/check-circle-blue.svg"
                  alt="HelpSite Logo"
                  width={17.778}
                  height={17.778}
                  className="mr-1"
                />
                Uptime/Reliability SLA
              </p>
              <p className="flex items-center">
                <Image
                  src="/images/icons/check-circle-blue.svg"
                  alt="HelpSite Logo"
                  width={17.778}
                  height={17.778}
                  className="mr-1"
                />
                API Access
              </p>
            </div>
            <div className="flex items-center justify-center pr-4">
              <a
                href="mailto:info@helpsite.com?Subject=Enterprise%20Plan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact us about the Enterprise Plan"
              >
                <Button className="bg-gray-200 text-gray-900 flex items-center px-4 py-2 mt-4 md:mt-0">
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Us
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div>
        <p className="text-xl font-medium leading-normal text-foreground mb-2">
          Previous Bills
        </p>
        <DataTable columns={columns} data={[]} />
      </div>
    </div>
  );
}
