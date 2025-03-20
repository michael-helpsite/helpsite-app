"use client";

import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useUpdateSite } from "@/hooks/sites/useUpdateSite";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useRouter } from "next/navigation";
import { FileUpload } from "@/components/ui/file-upload";

// ✅ Validation Schema
const siteSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  website_url: z.string().url("Invalid URL").optional(),
  subdomain: z.string().min(3, "Subdomain must be at least 3 characters"),
  cname: z.string().url("Invalid URL").optional(),
  logo_url: z.string().optional(),
  favicon_url: z.string().optional(),
});

interface SiteFormProps {
  site: any;
}

export default function CustomizeSiteForm({ site }: SiteFormProps) {
  const { mutate: updateSite, isLoading } = useUpdateSite();
  const router = useRouter();

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(siteSchema),
    defaultValues: {
      title: "",
      website_url: "",
      subdomain: "",
      cname: "",
      logo_url: "",
      favicon_url: "",
    },
  });

  // ✅ Prepopulate form when site data is available
  useEffect(() => {
    if (site) {
      setValue("title", site.title);
      setValue("website_url", site.website_url || "");
      setValue("subdomain", site.subdomain);
      setValue("cname", site.cname || "");
      setValue("logo_url", site.logo_url || "");
      setValue("favicon_url", site.favicon_url || "");
    }
  }, [site, setValue]);

  const onSubmit = (data: any) => {
    updateSite(
      { siteId: site.id, data },
      {
        onSuccess: () => {
          alert("Site updated successfully!");
          router.push("/settings/sites");
        },
      },
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Company Title */}
      <div>
        <Label className="text-[#18181B] text-sm font-medium leading-none">
          Company Title
        </Label>
        <Controller
          name="title"
          control={control}
          render={({ field }) => <Input {...field} className="mt-2" />}
        />
        {errors.title && (
          <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>
        )}
      </div>

      {/* Logo Upload */}
      <div>
        <Label className="text-[#18181B] text-sm font-medium leading-none">
          Logo
        </Label>
        <Controller
          name="logo_url"
          control={control}
          render={({ field }) => (
            <FileUpload {...field} className="mt-2" accept=".png,.jpg" />
          )}
        />
        <p className="text-[#71717A] text-sm mt-1">
          A rectangular .png or .jpg logo is recommended.
        </p>
      </div>

      {/* Favicon Upload */}
      <div>
        <Label className="text-[#18181B] text-sm font-medium leading-none">
          Favicon
        </Label>
        <Controller
          name="favicon_url"
          control={control}
          render={({ field }) => (
            <FileUpload {...field} className="mt-2" accept=".ico,.png" />
          )}
        />
        <p className="text-[#71717A] text-sm mt-1">
          A 32x32px .ico or .png is recommended.
        </p>
      </div>

      <Separator />

      {/* Main Website URL */}
      <div>
        <Label className="text-[#18181B] text-sm font-medium leading-none">
          Main Website URL (Optional)
        </Label>
        <Controller
          name="website_url"
          control={control}
          render={({ field }) => <Input {...field} className="mt-2" />}
        />
        <p className="text-[#71717A] text-sm mt-1">
          The URL of your main website. Your knowledge base will link to this.
        </p>
      </div>

      <Separator />

      {/* Helpsite URL */}
      <div>
        <Label className="text-[#18181B] text-sm font-medium leading-none">
          HelpSite URL
        </Label>
        <Controller
          name="subdomain"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              className="mt-2"
              placeholder="yourcompany"
              suffix=".helpsite.com"
            />
          )}
        />
        {errors.subdomain && (
          <p className="text-red-500 text-xs mt-1">
            {errors.subdomain.message}
          </p>
        )}
        <p className="text-[#71717A] text-sm mt-1">
          Your knowledge base site will appear at this URL.
        </p>
      </div>

      {/* Custom Domain */}
      <div>
        <Label className="text-[#18181B] text-sm font-medium leading-none">
          Custom Domain (Optional)
        </Label>
        <Controller
          name="cname"
          control={control}
          render={({ field }) => <Input {...field} className="mt-2" />}
        />
        <p className="text-[#71717A] text-sm mt-1">
          You can use your own custom domain as your knowledge base URL. After
          you choose a domain, we'll provide instructions for setting up a CNAME
          DNS record.
        </p>
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        className="bg-[#3B82F6] text-white w-full rounded-md mt-4"
        disabled={isLoading}
      >
        {isLoading ? "Updating..." : "Update Site"}
      </Button>
    </form>
  );
}
