"use client";

import ContactForm from "@/components/sites/contact-form";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Info } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useEditContactForm } from "@/hooks/contact-forms/useEditContactForm";
import { useParams } from "next/navigation";
import { Loader2Icon } from "lucide-react";
import { ErrorMessage } from "@/components/error-message";

export default function ContactPage() {
  const { siteId } = useParams();
  const { data, isLoading, error } = useEditContactForm(siteId);

  if (error) return <ErrorMessage error={error} resource="contact form" />;

  return (
    <div className="max-w-3xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-[18px] leading-[28px] font-medium text-[#18181B]">
          Contact Form
        </h1>
        <p className="text-[#71717A] text-sm font-normal leading-[20px] font-sans">
          HelpSite offers a smart contact form allowing your site’s users to
          easily get in contact with you, while also presenting suggested
          answers or articles as they type, saving them time, and saving you
          support tickets. Contact form submissions simply get sent to the email
          address you specify below.{" "}
          <a
            href="https://help.helpsite.com/articles/contact-form"
            className="text-[#00F]"
          >
            Learn more.
          </a>
        </p>
      </div>

      {isLoading ? (
        <Loader2Icon className="animate-spin" />
      ) : (
        <ContactForm initialData={data} siteId={siteId} />
      )}

      <Separator />

      <Alert className="bg-blue-50 border border-blue-400 text-blue-700 mt-6">
        <Info className="h-4 w-4 mr-2" />
        <AlertDescription>
          Advanced: Learn how to customize the text on our contact form. If you
          need additional help regarding the contact form, just get in touch.
        </AlertDescription>
      </Alert>
    </div>
  );
}
