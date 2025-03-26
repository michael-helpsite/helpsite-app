"use client";

import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const formSchema = z.object({
    enableContactForm: z.boolean().default(false),
    includeMetadata: z.boolean().default(false),
    email: z.string().email("Invalid email address"),
});

type ContactFormValues = z.infer<typeof formSchema>;

export default function ContactForm() {
    const {
        register,
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<ContactFormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            enableContactForm: false,
            includeMetadata: false,
            email: "",
        },
    });

    const onSubmit = (data: ContactFormValues) => {
        console.log("Contact Form Submitted:", data);
        // TODO: Call your mutation or API here
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-6">
            <div className="space-y-2">
                <Controller
                    control={control}
                    name="enableContactForm"
                    render={({ field }) => (
                        <div className="flex items-start gap-2">
                            <Checkbox
                                id="enableContactForm"
                                checked={field.value}
                                onCheckedChange={field.onChange}
                            />
                            <div>
                                <Label
                                    htmlFor="enableContactForm"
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
            </div>

            <div className="space-y-2">
                <Controller
                    control={control}
                    name="includeMetadata"
                    render={({ field }) => (
                        <div className="flex items-start gap-2">
                            <Checkbox
                                id="includeMetadata"
                                checked={field.value}
                                onCheckedChange={field.onChange}
                            />
                            <div>
                                <Label
                                    htmlFor="includeMetadata"
                                    className="text-sm font-medium text-[#18181B]"
                                >
                                    Include user’s IP address & user agent
                                </Label>
                                <p className="text-sm text-[#71717A]">
                                    If checked, the contact form submission email will include the
                                    visitor's IP & user agent which can be helpful. Or, uncheck it to
                                    give users more privacy.
                                </p>
                            </div>
                        </div>
                    )}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-[#18181B]">
                    Email address for contact form submissions
                </Label>
                <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    {...register("email")}
                />
                {errors.email && (
                    <p className="text-sm text-red-500">{errors.email.message}</p>
                )}
                <p className="text-sm text-[#71717A]">
                    Messages submitted via your site's contact form will get sent to this
                    address.
                </p>
            </div>

            <Button type="submit" className="bg-[#3B82F6] text-white">
                Save
            </Button>
        </form>
    );
}
