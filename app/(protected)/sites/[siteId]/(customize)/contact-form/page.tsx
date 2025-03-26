import ContactForm from "@/components/sites/ContactForm";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Info } from "lucide-react";

export default function ContactPage() {
  return (
      <div className="max-w-3xl space-y-6">
        <div className="space-y-2">
          <h1 className="text-[18px] leading-[28px] font-medium text-[#18181B]">
            Contact Form
          </h1>
          <p className="text-sm text-[#00F] leading-[20px]">
            HelpSite offers a smart contact form allowing your site’s users to
            easily get in contact with you, while also presenting suggested
            answers or articles as they type, saving them time, and saving you
            support tickets. Contact form submissions simply get sent to the email
            address you specify below. Learn more.
          </p>
        </div>

        <ContactForm />

        <Alert className="bg-blue-50 border border-blue-400 text-blue-700 mt-6">
          <Info className="h-4 w-4 mr-2" />
          <AlertDescription>
            <strong>Advanced:</strong> Learn how to customize the text on our
            contact form. If you need additional help regarding the contact form,
            just get in touch.
          </AlertDescription>
        </Alert>
      </div>
  );
}
