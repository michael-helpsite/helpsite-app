"use client";

import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useUpdateSite } from "@/hooks/sites/useUpdateSite";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import LogoUploader from "@/components/logo-uploader";
import FaviconUploader from "@/components/favicon-uploader";
import { LoadingButton } from "@/components/loading-button";
import { useToast } from "@/hooks/use-toast";
import { ToastAction } from "@/components/ui/toast";
import { renderErrorList } from "@/lib/formatter";
import { useSiteCredentials } from "@/hooks/useSiteCredentials";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2Icon } from "lucide-react";

const siteSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  website_url: z.string().optional(),
  subdomain: z.string().min(3, "Subdomain must be at least 3 characters"),
  cname: z.string().optional(),
  logo_url: z.string().optional(),
  favicon_url: z.string().optional(),
});

interface SiteFormProps {
  site: any;
}

export default function CustomizeSiteForm({ site }: SiteFormProps) {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { mutate: updateSite, isPending } = useUpdateSite();
  const { siteCredentials, isLoading } = useSiteCredentials(site.id);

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
          toast({
            title: "Site updated",
            description: "Site was successfully updated.",
          });

          queryClient.refetchQueries({
            queryKey: ["sites"],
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

  if (isLoading) {
    return <Loader2Icon className="animate-spin" />;
  }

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
        <p className="text-[#71717A] text-sm mt-1">
          Usually the name of your company, or product. Shown on your knowledge
          base.
        </p>
      </div>

      <Controller
        name="logo_url"
        control={control}
        render={({ field }) => (
          <LogoUploader
            {...field}
            s3UploadSignature={siteCredentials.s3_upload_signature}
          />
        )}
      />

      <Controller
        name="favicon_url"
        control={control}
        render={({ field }) => (
          <FaviconUploader
            {...field}
            s3UploadSignature={siteCredentials.s3_upload_signature}
          />
        )}
      />

      {/* Website URL */}
      <div>
        <Label className="text-[#18181B] text-sm leading-none mb-2">
          <span className="font-medium">Main Website URL</span>{" "}
          <span className="font-normal">(Optional)</span>
        </Label>
        <Controller
          name="website_url"
          control={control}
          render={({ field }) => <Input {...field} />}
        />
        {errors.website_url && (
          <p className="text-red-500 text-xs mt-1">
            {errors.website_url.message}
          </p>
        )}
        <p className="text-[#71717A] text-sm mt-1">
          The URL of your main website. Your knowledge base will link to this,
          if you set one.
        </p>
      </div>

      <Separator />

      <p className="text-[#18181B] text-[18px] leading-[28px] font-medium font-sans">
        URL
      </p>

      {/* Helpsite Subdomain */}
      <div>
        <Label className="text-[#18181B] text-sm font-medium leading-none mb-2">
          HelpSite URL
        </Label>
        <Controller
          name="subdomain"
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
                .helpsite.com
              </span>
            </div>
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
        <Label className="text-[#18181B] text-sm font-medium leading-none mb-2">
          Custom Domain (Optional)
        </Label>
        <Controller
          name="cname"
          control={control}
          render={({ field }) => (
            <div className="flex rounded-md shadow-sm">
              <span className="inline-flex items-center px-3 h-10 rounded-l-md border border-r-0 border-gray-300 text-gray-600 text-sm">
                https://
              </span>
              <Input
                {...field}
                className="flex-1 h-10 block w-full rounded-l-none border border-gray-300 border-l-0 focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
              />
            </div>
          )}
        />
        <p className="text-[#71717A] text-sm mt-1">
          You can use your own custom domain as your knowledge base URL. After
          you choose a domain, we&#39;ll provide instructions for{" "}
          <a
            href="https://help.helpsite.com/articles/3-custom-domain-or-subdomain-for-your-help-site"
            className="text-[#00F]"
            target="_blank"
            rel="noopener noreferrer"
          >
            setting up a CNAME DNS record
          </a>
          .
        </p>
      </div>

      <LoadingButton
        type="submit"
        className="bg-[#3B82F6] text-white py-2 rounded-md flex justify-center items-center hover:bg-blue-600 transition-colors"
        loading={isPending}
      >
        Update Site
      </LoadingButton>
    </form>
  );
}
