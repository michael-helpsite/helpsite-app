"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Image from "next/image";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { LoadingButton } from "@/components/loading-button";
import { useResendConfirmation } from "@/hooks/auth/useResendConfirmation";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  email: z.string().email("Invalid email"),
});

const ResendConfirmationPage = () => {
  const { toast } = useToast();
  const [error, setError] = useState("");
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    defaultValues: {
      email: "",
    },
    resolver: zodResolver(formSchema),
  });

  const resendConfirmation = useResendConfirmation();

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    setError("");

    resendConfirmation.mutate(
      { email: data.email },
      {
        onSuccess: () => {
          toast({
            title: "Resend Confirmation",
            description:
              "You will receive an email with instructions about how to confirm your account in a few minutes.",
          });
          router.push(`/`);
          form.reset();
        },
        onError: (err: any) => {
          const message =
            err?.response?.data?.errors?.[0] || "Something went wrong";
          setError(message);
        },
      },
    );
  };

  return (
    <div className="grid min-h-svh">
      <div className="flex flex-col justify-center items-center relative w-full max-w-full">
        <div className="absolute top-[40px] left-[40px] max-[767px]:left-1/2 max-[767px]:-translate-x-1/2">
          <Link href="/" title="Helpsite">
            <Image
              src="/images/logos/helpsite-logo.svg"
              alt="Logo"
              width={94}
              height={24}
            />
          </Link>
        </div>
        <div className="max-w-sm w-full flex flex-col items-center">
          <p className="mb-3">📨</p>
          <p className="text-xl font-semibold text-center text-gray-900">
            Resend confirmation Instruction
          </p>

          {error && (
            <Alert
              variant="destructive"
              className="flex items-center space-x-2 mt-5 [&>svg]:top-3"
            >
              <AlertCircle className="h-4 w-4 flex-shrink-0 self-center" />
              <AlertTitle className="flex-1">{error}</AlertTitle>
            </Alert>
          )}

          <Form {...form}>
            <form
              className="w-full space-y-6 mt-8"
              onSubmit={form.handleSubmit(onSubmit)}
            >
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="Email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <p className="text-[#71717A] text-sm leading-5 font-normal font-sans">
                Usually the name of your product or company. Shown on your
                knowledge base
              </p>

              <LoadingButton
                type="submit"
                className="w-full bg-blue-500 text-white py-2 rounded-md flex justify-center items-center"
                loading={resendConfirmation.isPending}
              >
                Resend confirmation instructions
              </LoadingButton>
            </form>
          </Form>

          <p className="grid justify-center text-center mt-5 space-y-5">
            <Link
              href="/"
              className="text-[#3B82F6] text-sm leading-5 font-medium font-sans"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className="text-[#3B82F6] text-sm leading-5 font-medium font-sans"
            >
              Sign up
            </Link>
            <Link
              href="/forgot_password"
              className="text-[#3B82F6] text-sm leading-5 font-medium font-sans"
            >
              Forgot your password?
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResendConfirmationPage;
