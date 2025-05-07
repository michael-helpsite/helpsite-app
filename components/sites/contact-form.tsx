"use client";

import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUpdateContactForm } from "@/hooks/contact-forms/useUpdateContactForm";
import { useToast } from "@/hooks/use-toast";
import { ToastAction } from "@/components/ui/toast";
import { renderErrorList } from "@/lib/formatter";
import { useQueryClient } from "@tanstack/react-query";
import { LoadingButton } from "@/components/loading-button";

const formSchema = z.object({
  contact_form_enabled: z.boolean().default(false),
  contact_form_ip_address: z.boolean().default(false),
  contact_form_email: z.string(),
});

type ContactFormValues = z.infer<typeof formSchema>;

interface ContactFormProps {
  siteId: number | string | string[];
  initialData?: Partial<ContactFormValues>;
}

export default function ContactForm({ siteId, initialData }: ContactFormProps) {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      contact_form_enabled: initialData?.contact_form_enabled ?? false,
      contact_form_ip_address: initialData?.contact_form_ip_address ?? false,
      contact_form_email: initialData?.contact_form_email ?? "",
    },
  });

  // @ts-ignore
  const { mutate: updateContactForm, isLoading } = useUpdateContactForm();

  const onSubmit = (data: ContactFormValues) => {
    updateContactForm(
      { siteId, ...data },
      {
        onSuccess: () => {
          toast({
            title: "Contact form updated",
            description: "Contact form was successfully updated.",
          });

          queryClient.refetchQueries({
            queryKey: ["site", siteId, "contact-form"],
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

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-6">
      <Controller
        control={control}
        name="contact_form_enabled"
        render={({ field }) => (
          <div className="flex items-start gap-2">
            <Checkbox
              id="contact_form_enabled"
              checked={field.value}
              onCheckedChange={field.onChange}
              className="mt-1.5 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600 dark:text-foreground"
            />
            <div>
              <Label
                htmlFor="contact_form_enabled"
                className="text-sm font-medium text-[#18181B]"
              >
                Enable Contact Form
              </Label>
              <p className="text-sm text-[#71717A]">
                If checked, your site will have a Contact Form that sends emails
                to the address below.
              </p>
            </div>
          </div>
        )}
      />

      <Controller
        control={control}
        name="contact_form_ip_address"
        render={({ field }) => (
          <div className="flex items-start gap-2">
            <Checkbox
              id="contact_form_ip_address"
              checked={field.value}
              onCheckedChange={field.onChange}
              className="mt-1.5 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600 dark:text-foreground"
            />
            <div>
              <Label
                htmlFor="contact_form_ip_address"
                className="text-sm font-medium text-[#18181B]"
              >
                Include user’s IP address & user agent
              </Label>
              <p className="text-sm text-[#71717A]">
                If checked, the contact form submission email will include the
                visitor&#39;s IP & user agent which can be helpful. Or, uncheck
                it to give users more privacy.
              </p>
            </div>
          </div>
        )}
      />

      <div className="space-y-2">
        <Label
          htmlFor="contact_form_email"
          className="text-sm font-medium text-[#18181B]"
        >
          Email address for contact form submissions
        </Label>
        <Input
          id="contact_form_email"
          type="text"
          placeholder="you@example.com"
          {...register("contact_form_email")}
        />
        {errors.contact_form_email && (
          <p className="text-sm text-red-500">
            {errors.contact_form_email.message}
          </p>
        )}
        <p className="text-sm text-[#71717A]">
          Messages submitted via your site&#39;s contact form will get sent to
          this address.
        </p>
      </div>

      <LoadingButton
        type="submit"
        className="bg-[#3B82F6] text-white hover:bg-blue-600 transition-colors"
        loading={isLoading}
      >
        {isLoading ? "Saving..." : "Save"}
      </LoadingButton>
    </form>
  );
}
