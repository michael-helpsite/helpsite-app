"use client";

import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCreateSite } from "@/hooks/sites/useCreateSite";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { LoadingButton } from "@/components/loading-button";
import { ToastAction } from "@/components/ui/toast";
import { renderErrorList } from "@/lib/formatter";
import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";

interface SiteFormProps {
  onboarding?: boolean;
}

const getSiteSchema = (onboarding: boolean) =>
  z
    .object({
      title: z.string().min(3, "Company title must be at least 3 characters"),
      website_url: z.string(),
      subdomain: z
        .string()
        .min(3, "HelpSite URL must be at least 3 characters"),
      cname: z.string().optional(),
      hear_about_us: onboarding
        ? z.string().min(1, "Please select how you heard about us")
        : z.string().optional(),
      hear_about_us_other: z.string().optional(),
    })
    .refine(
      (data) =>
        !(onboarding && data.hear_about_us === "Other") ||
        !!data.hear_about_us_other?.trim(),
      {
        message: "Please specify how you heard about us.",
        path: ["hear_about_us_other"],
      },
    );

export default function SiteForm({ onboarding = false }: SiteFormProps) {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { mutate: createSite, isPending: isCreating } = useCreateSite();
  const router = useRouter();

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(getSiteSchema(onboarding)),
    defaultValues: {
      title: "",
      website_url: "",
      subdomain: "",
      cname: "",
      hear_about_us: "",
      hear_about_us_other: "",
    },
  });

  const onSubmit = (data: any) => {
    createSite(
      { site: data },
      {
        onSuccess: (response) => {
          toast({
            title: "Site Created",
            description: "Site was successfully created.",
          });

          queryClient.refetchQueries({ queryKey: ["sites"] });
          const { id } = response;
          router.push(`/sites/${id}/articles`);
        },
        onError: (error) => {
          // @ts-ignore
          const { errors } = error?.response?.data;
          toast({
            title: "Something went wrong",
            description: renderErrorList(errors),
            variant: "destructive",
            duration: Infinity,
            action: (
              <ToastAction altText="Billing">
                <Link href="/settings/billing">Billing</Link>
              </ToastAction>
            ),
          });
        },
      },
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-md mt-3">
      <div>
        <Label className="text-[#18181B] text-sm font-medium">
          Company Title
        </Label>
        <Controller
          name="title"
          control={control}
          render={({ field }) => (
            <Input {...field} className="mt-2" placeholder="Company Name" />
          )}
        />
        {errors.title && (
          <p className="text-red-500 text-xs">{errors.title.message}</p>
        )}
        <p className="text-[#71717A] text-sm mt-1">
          Usually the name of your product or company. Shown on your knowledge
          base.
        </p>
      </div>

      <div>
        <Label className="text-[#18181B] text-sm font-medium">
          Main Website URL (Optional)
        </Label>
        <Controller
          name="website_url"
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              className="mt-2"
              placeholder="https://example.com"
            />
          )}
        />
        {errors.website_url && (
          <p className="text-red-500 text-xs">{errors.website_url.message}</p>
        )}
      </div>

      <div>
        <Label className="text-[#18181B] text-sm font-medium">
          Choose a HelpSite URL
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
          <p className="text-red-500 text-xs">{errors.subdomain.message}</p>
        )}
        <p className="text-[#71717A] text-sm mt-1">
          Your knowledge base site will appear at this URL.
        </p>
      </div>

      <div>
        <Label className="text-[#18181B] text-sm font-medium mb-2">
          Choose a Custom Domain (Optional)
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
                placeholder="help.yourdomain.com"
                className="flex-1 h-10 block w-full rounded-l-none border border-gray-300 border-l-0 focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
              />
            </div>
          )}
        />
      </div>

      {onboarding && (
        <>
          <div>
            <Label className="text-[#18181B] text-sm font-medium">
              How did you hear about us?
            </Label>
            <Controller
              name="hear_about_us"
              control={control}
              render={({ field }) => (
                <select
                  {...field}
                  className="mt-2 block w-full border border-gray-300 rounded-md p-2 text-sm"
                >
                  <option value="">Select</option>
                  <option value="Google Search">Google Search</option>
                  <option value="Word of Mouth / Referral">
                    Word of Mouth / Referral
                  </option>
                  <option value="Email Marketing">Email Marketing</option>
                  <option value="HelpSite was used on another site">
                    HelpSite was used on another site
                  </option>
                  <option value="Comparison / Review Site">
                    Comparison / Review Site
                  </option>
                  <option value="Online Community or Forum">
                    Online Community or Forum
                  </option>
                  <option value="Previous Customer / Returning User">
                    Previous Customer / Returning User
                  </option>
                  <option value="Other">Other</option>
                </select>
              )}
            />
            {errors.hear_about_us && (
              <p className="text-red-500 text-xs">
                {errors.hear_about_us.message}
              </p>
            )}
          </div>

          {watch("hear_about_us") === "Other" && (
            <div>
              <Label className="text-[#18181B] text-sm font-medium mt-2">
                Please specify
              </Label>
              <Controller
                name="hear_about_us_other"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    className="mt-2"
                    placeholder="Please specify..."
                  />
                )}
              />
              {errors.hear_about_us_other && (
                <p className="text-red-500 text-xs">
                  {errors.hear_about_us_other.message}
                </p>
              )}
            </div>
          )}
        </>
      )}

      <LoadingButton
        type="submit"
        className="bg-[#3B82F6] text-white rounded-md w-full hover:bg-blue-600 transition-colors"
        loading={isCreating}
      >
        Create Site
      </LoadingButton>
    </form>
  );
}
