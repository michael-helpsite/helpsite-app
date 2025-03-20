"use client";

import { CheckCircle, ShieldCheck, Lock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const plans = [
  {
    name: "Free",
    price: "$0",
    per: "/ month",
    description: "For solo entrepreneurs",
    features: ["25 Articles", "1 Team Member", "1 Site", "Custom Domain & SSL"],
    isCurrent: true,
    gradient: "bg-white",
  },
  {
    name: "Standard",
    price: "$14.99",
    per: "/ per month",
    description: "As your business scales",
    features: [
      "250 Articles",
      "5 Team Members",
      "2 Sites",
      "Custom Domain & SSL",
      "Remove HelpSite Branding",
    ],
    isCurrent: false,
    gradient: "bg-white",
  },
  {
    name: "Gold",
    price: "$49.99",
    per: "/ per month",
    description: "For larger businesses",
    features: [
      "2,500 Articles",
      "50 Team Members",
      "5 Sites",
      "Custom Domain & SSL",
      "Remove HelpSite Branding",
      "Custom HTML/CSS",
      "Private/Internal KB",
      "Custom Redirects",
    ],
    isCurrent: false,
    gradient: "bg-gradient-to-br from-purple-500 to-blue-500 text-white",
  },
  {
    name: "Plus",
    price: "$99.99",
    per: "/ per month",
    description: "For more complex businesses",
    features: [
      "10,000 Articles",
      "250 Team Members",
      "25 Sites",
      "Custom Domain & SSL",
      "Remove HelpSite Branding",
      "Custom HTML/CSS",
      "Private/Internal KB",
      "Custom Roles/Permissions",
      "Custom Redirects",
    ],
    isCurrent: false,
    gradient: "bg-gradient-to-br from-yellow-400 to-orange-500 text-white",
  },
];

export default function BillingPage() {
  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      <h1 className="text-[#18181B] text-2xl font-medium leading-[32px]">
        Manage Your Plan
      </h1>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {plans.map((plan, index) => (
          <Card key={index} className={`${plan.gradient} p-6 rounded-lg`}>
            <CardHeader className="space-y-2">
              <h2 className="text-2xl font-medium">{plan.name}</h2>
              <div className="flex items-baseline">
                <span className="text-5xl font-medium">{plan.price}</span>
                <span className="text-xs text-gray-500">{plan.per}</span>
              </div>
              <p className="text-sm text-gray-700">{plan.description}</p>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {plan.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-center text-sm text-gray-900"
                  >
                    <CheckCircle className="w-4 h-4 text-blue-500 mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
              {plan.isCurrent ? (
                <Button className="w-full bg-gray-300 mt-4 cursor-not-allowed">
                  Current Plan
                </Button>
              ) : (
                <Button className="w-full bg-blue-600 text-white mt-4 hover:bg-blue-700">
                  Upgrade
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Enterprise Plan */}
      <div className="border-t pt-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="max-w-lg">
            <h2 className="text-3xl font-normal text-[#101828]">Enterprise</h2>
            <p className="text-sm text-[#18181B]">
              For companies of 1,000+ seeking custom solutions and personalized
              support.
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-gray-700">
            <div>
              <p className="font-medium">Unlimited</p>
              <p>Team Members</p>
              <p>Sites</p>
            </div>
            <div>
              <p className="font-medium">Features</p>
              <p className="flex items-center">
                <ShieldCheck className="w-4 h-4 mr-2 text-blue-600" />
                Prioritized Support
              </p>
              <p className="flex items-center">
                <ShieldCheck className="w-4 h-4 mr-2 text-blue-600" />
                Prioritized Feature Request
              </p>
              <p className="flex items-center">
                <ShieldCheck className="w-4 h-4 mr-2 text-blue-600" />
                Concierge Onboarding
              </p>
            </div>
            <div>
              <p className="font-medium">Security</p>
              <p className="flex items-center">
                <Lock className="w-4 h-4 mr-2 text-blue-600" />
                Advanced Customizations
              </p>
              <p className="flex items-center">
                <Lock className="w-4 h-4 mr-2 text-blue-600" />
                Uptime/Reliability SLA
              </p>
              <p className="flex items-center">
                <Lock className="w-4 h-4 mr-2 text-blue-600" />
                API Access
              </p>
            </div>
            <div>
              <Button className="bg-gray-200 text-gray-900 flex items-center px-4 py-2">
                <Mail className="w-4 h-4 mr-2" />
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
