"use client";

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
import { useChangePassword } from "@/hooks/auth/useChangePassword";
import { ToastAction } from "@/components/ui/toast";
import { useToast } from "@/hooks/use-toast";
import { useSearchParams } from "next/navigation";
import { LoadingButton } from "@/components/loading-button";
import {renderErrorList} from "@/lib/formatter";

const formSchema = z.object({
  password_confirmation: z
    .string()
    .min(6, "Password must be 8 characters or longer"),
  password: z.string().min(6, "Password must be 8 characters or longer"),
});

const LoginPage = () => {
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [message] = useState<string | null>(null);
  const token = searchParams.get("reset_password_token");

  const { mutate: changePassword, isPending } = useChangePassword();

  const form = useForm<z.infer<typeof formSchema>>({
    defaultValues: {
      password_confirmation: "",
      password: "",
    },
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    changePassword(
      {
        ...data,
        reset_password_token: token,
      },
      {
        onSuccess: () => {
          toast({
            title: "Reset Password",
            description: "Your password was changed successfully.",
          });
          router.push("/");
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
    <div className="grid min-h-svh">
      <div className="flex flex-col justify-center items-center relative w-full max-w-full">
        <div className="absolute top-[40px] left-[40px] max-[767px]:left-1/2 max-[767px]:-translate-x-1/2">
          <Link href="/public" title="Helpsite">
            <Image
              src="/images/logos/helpsite-logo.svg"
              alt="Logo"
              width={94}
              height={24}
            />
          </Link>
        </div>
        <div className="max-w-sm w-full flex flex-col items-center">
          <p className="text-xl font-semibold text-center text-gray-900">
            Change your password
          </p>

          {message && (
            <Alert
              variant="destructive"
              className="flex items-center space-x-2 mb-4 mt-5 [&>svg]:top-3"
            >
              <AlertCircle className="h-4 w-4 flex-shrink-0 self-center" />
              <AlertTitle className="flex-1 mb-0">{message}</AlertTitle>
            </Alert>
          )}

          <Form {...form}>
            <form
              className="w-full space-y-6 mt-8"
              onSubmit={form.handleSubmit(onSubmit)}
            >
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>New password</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        {...field}
                        className="focus-visible:ring-1 focus-visible:ring-blue-500"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password_confirmation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirm new password</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        {...field}
                        className="focus-visible:ring-1 focus-visible:ring-blue-500"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <LoadingButton
                type="submit"
                className="w-full bg-blue-500 text-white py-2 rounded-md flex justify-center items-center hover:bg-blue-600 transition-colors"
                loading={isPending}
              >
                Change my password
              </LoadingButton>
            </form>
          </Form>

          <p className="grid justify-center text-center mt-5 space-y-5">
            <Link
              href="/public"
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
              href="/resend_confirmation"
              className="text-[#3B82F6] text-sm leading-5 font-medium font-sans"
            >
              Didn&#39;t receive confirmation instructions?
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
