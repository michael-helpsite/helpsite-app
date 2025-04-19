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
import { signIn, getSession } from "next-auth/react";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { LoadingButton } from "@/components/loading-button";
//import { useSearchParams } from "next/navigation";

const formSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

const LoginPage = () => {
  const [error, setError] = useState("");
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  //const searchParams = useSearchParams();
  const [confirmed, setConfirmed] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setLoading(true);
    setError("");

    const result = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });

    if (result?.error) {
      setError("Invalid email or password");
      setLoading(false);
    } else {
      const session = await getSession();
      setLoading(false);

      // @ts-ignore
      if (session?.site_id) {
        // @ts-ignore
        router.push(`/sites/${session.site_id}/articles`);
      } else {
        router.push("/onboarding");
      }
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      setConfirmed(params.get("confirmed") === "1");
    }
  }, []);

  /**
   * const searchParams = useSearchParams();
   *   const confirmed = searchParams.get("confirmed") === "1";
   */

  /**
   *
   *   useEffect(() => {
   *     const msg = searchParams.get("callbackUrl");
   *     if (msg) {
   *       setMessage("You need to sign in or sign up before continuing.");
   *     }
   *   }, [searchParams]);
   */

  return (
    <div className="grid min-h-svh grid-cols-1 lg:grid-cols-[1fr_475px]">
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
          <p className="text-xl font-semibold text-center text-gray-900">
            Sign in to your account
          </p>
          <p className="text-sm text-center text-gray-500 mt-2">
            Enter your email below to login to your account.
          </p>

          {confirmed && (
            <Alert className="flex items-center space-x-2 mt-5 [&>svg]:top-3">
              <AlertCircle className="h-4 w-4 flex-shrink-0 self-center" />
              <AlertTitle className="flex-1">
                Email confirmed successfully. Please sign in.
              </AlertTitle>
            </Alert>
          )}

          {error && (
            <Alert
              className="flex items-center space-x-2 mt-5 [&>svg]:top-3"
              variant="destructive"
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
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex justify-between">
                      <FormLabel>Password</FormLabel>
                      <Link
                        href="/forgot_password"
                        className="text-sm text-link-blue"
                      >
                        Forgot your password?
                      </Link>
                    </div>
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
                className="w-full bg-blue-500 text-white py-2 rounded-md flex justify-center items-center"
                loading={loading}
              >
                Sign in
              </LoadingButton>
            </form>
          </Form>

          <p className="text-sm text-center mt-5">
            Don’t have an account?
            <Link href="/signup" className="ml-1 text-link-blue underline">
              Sign up
            </Link>
          </p>

          <p className="text-sm text-center mt-3">
            <Link href="/resend_confirmation" className="ml-1 text-link-blue">
              Didn’t receive confirmation instructions?
            </Link>
          </p>
        </div>
      </div>

      <div className="relative hidden lg:block h-full w-full ml-auto">
        <div
          className="relative w-full h-full flex items-center justify-center text-center px-12"
          style={{
            backgroundImage: "url('/images/sections/login-bg.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="text-[#F4F4F5] text-4xl leading-none font-normal font-sans drop-shadow-2xl max-w-3xl">
            Everything you need to make a knowledge base, the easy way
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
