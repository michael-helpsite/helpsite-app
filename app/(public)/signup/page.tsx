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
import { LoadingButton } from "@/components/loading-button";

const formSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters long"),
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password must be at least 8 characters long"),
});

const SignupPage = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
    },
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    console.log(data);
  };

  return (
    <div className="grid min-h-svh grid-cols-1 lg:grid-cols-[475px_1fr]">
      <div className="relative hidden lg:block h-full w-full ml-auto">
        <Image
          src="/images/sections/login-cover.svg"
          alt="Image"
          fill
          className="absolute inset-0 object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </div>
      <div className="flex flex-col justify-center items-center relative w-full max-w-full">
        <div className="w-full flex justify-between items-center p-[40px] absolute top-0 left-0 right-0 max-[767px]:flex-col max-[767px]:items-center max-[767px]:gap-4">
          <Link href="/" title="Helpsite">
            <Image
              src="/images/logos/helpsite-logo.svg"
              alt="HelpSite Logo"
              width={94}
              height={24}
            />
          </Link>
          <p className="text-sm text-gray-500">
            Already have an account?
            <Link href="/" className="ml-1 text-link-blue">
              Sign in
            </Link>
          </p>
        </div>

        {/* Form Section */}
        <div className="max-w-sm w-full flex flex-col items-center mt-20">
          <p className="text-xl font-semibold text-center text-gray-900">
            Welcome to HelpSite 👋
          </p>
          <p className="text-sm text-center text-gray-500 mt-2">
            Your customers and team members have questions. HelpSite helps them
            find answers—fast.
          </p>

          <Form {...form}>
            <form
              className="w-full space-y-6 mt-6"
              onSubmit={form.handleSubmit(onSubmit)}
            >
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input type="text" placeholder="Full Name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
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
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="Password"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <LoadingButton
                type="submit"
                className="w-full bg-blue-500 text-white py-2 rounded-md"
                loading={false}
              >
                Create my help center - for free!
              </LoadingButton>
            </form>
          </Form>

          <p className="text-sm text-center mt-4 text-[#71717A]">
            By signing up, you agree to our{" "}
            <Link
              href="https://policies.google.com/terms"
              className="text-[#71717A] underline"
            >
              Terms of Service
            </Link>{" "}
            &{" "}
            <Link
              href="https://policies.google.com/privacy"
              className="text-[#71717A] underline"
            >
              Privacy Policy
            </Link>
            .
          </p>

          <p className="text-sm text-center mt-2">
            <Link href="/resend_confirmation" className="text-link-blue">
              Didn’t receive confirmation instructions?
            </Link>
          </p>
        </div>

        {/* Footer Section */}
        <footer className="text-xs text-center text-[#71717A] px-4 absolute bottom-[40px] left-0 right-0">
          This site is protected by reCAPTCHA and the Google{" "}
          <Link href="#" className="text-[#71717A] underline">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="#" className="text-[#71717A] underline">
            Terms of Service
          </Link>{" "}
          apply.
        </footer>
      </div>
    </div>
  );
};

export default SignupPage;
