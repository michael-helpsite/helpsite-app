"use client";

import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

// ✅ Validation Schema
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
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-md mx-auto">
      {/* Form Title */}
      <h2 className="text-[#09090B] text-2xl font-semibold text-center mb-6">
        Create a Knowledge Base Site
      </h2>

      {/* Company Title */}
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
              <Input {...field} className="flex-1" placeholder="your-site" />
            )}
          />
          <span className="text-gray-500">.helpsite.com</span>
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
            <Input
              {...field}
              className="mt-2"
              placeholder="https://yourdomain.com"
            />
          )}
        />
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        className="w-full bg-[#3B82F6] text-white rounded-md"
      >
        Create Site
      </Button>
    </form>
  );
}
