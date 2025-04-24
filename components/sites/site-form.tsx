"use client";

import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const siteSchema = z.object({
  companyTitle: z
    .string()
    .min(3, "Company title must be at least 3 characters"),
  websiteUrl: z.string().url("Enter a valid URL"),
  helpSiteUrl: z.string().min(3, "HelpSite URL must be at least 3 characters"),
  customDomain: z.string().optional(),
});

export default function SiteForm() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(siteSchema),
    defaultValues: {
      companyTitle: "",
      websiteUrl: "",
      helpSiteUrl: "",
      customDomain: "",
    },
  });

  const onSubmit = (data: any) => {
    console.log("Creating site with data:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-md mt-3">
      <div>
        <Label className="text-[#18181B] text-sm font-medium">
          Company Title
        </Label>
        <Controller
          name="companyTitle"
          control={control}
          render={({ field }) => (
            <Input {...field} className="mt-2" placeholder="Company Name" />
          )}
        />
        {errors.companyTitle && (
          <p className="text-red-500 text-xs">{errors.companyTitle.message}</p>
        )}
        <p className="text-[#71717A] text-sm mt-1">
          Usually the name of your product or company. Shown on your knowledge
          base.
        </p>
      </div>

      {/* Main Website URL */}
      <div>
        <Label className="text-[#18181B] text-sm font-medium">
          Main Website URL
        </Label>
        <Controller
          name="websiteUrl"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              className="mt-2"
              placeholder="https://example.com"
            />
          )}
        />
        {errors.websiteUrl && (
          <p className="text-red-500 text-xs">{errors.websiteUrl.message}</p>
        )}
      </div>

      {/* HelpSite URL */}
      <div>
        <Label className="text-[#18181B] text-sm font-medium">
          Choose a HelpSite URL
        </Label>
        <div className="flex items-center gap-2 mt-2">
          <Controller
            name="helpSiteUrl"
            control={control}
            render={({ field }) => (
              <div className="flex rounded-md shadow-sm">
                <span className="inline-flex items-center px-3 h-10 rounded-l-md border border-r-0 border-gray-300 text-gray-600 text-sm">
                  https://
                </span>
                <Input
                  {...field}
                  className="flex-1 h-10 block w-full border-y border-gray-300 border-x-0 rounded-none focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                />
                <span className="inline-flex items-center px-3 h-10 rounded-r-md border border-l-0 border-gray-300 text-gray-600 text-sm">
                  .helpsite.us
                </span>
              </div>
            )}
          />
        </div>
        {errors.helpSiteUrl && (
          <p className="text-red-500 text-xs">{errors.helpSiteUrl.message}</p>
        )}
        <p className="text-[#71717A] text-sm mt-1">
          Your knowledge base site will appear at this URL.
        </p>
      </div>

      {/* Custom Domain */}
      <div>
        <Label className="text-[#18181B] text-sm font-medium">
          Choose a Custom Domain (Optional)
        </Label>
        <Controller
          name="customDomain"
          control={control}
          render={({ field }) => (
            <div className="flex rounded-md shadow-sm">
              <span className="inline-flex items-center px-3 h-10 rounded-l-md border border-r-0 border-gray-300 text-gray-600 text-sm">
                https://
              </span>
              <Input
                {...field}
                placeholder="help.yourdomain.com"
                className="flex-1 h-10 block w-full rounded-l-none border border-gray-300 border-l-0 focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
              />
            </div>
          )}
        />
      </div>

      {/* Submit Button */}
      <Button type="submit" className="bg-[#3B82F6] text-white rounded-md">
        Create Site
      </Button>
    </form>
  );
}
