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
import { useSignup } from "@/hooks/auth/useSignup";
import { useState, useRef } from "react";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { ToastAction } from "@/components/ui/toast";
import { renderErrorList } from "@/lib/formatter";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Turnstile } from "@marsidev/react-turnstile";
import { useVerifyTurnstile } from "@/hooks/useVerifyTurnstile";

const formSchema = z.object({
  full_name: z.string().min(2, "Required field"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be 8 characters or longer"),
});

const SignupPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [token, setToken] = useState("");
  const ref = useRef(null);

  const { toast } = useToast();
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    defaultValues: {
      full_name: "",
      email: "",
      password: "",
    },
    resolver: zodResolver(formSchema),
  });

  const { mutate, isPending } = useSignup();
  const { mutateAsync: verifyToken, isPending: isPendingVerify } =
    useVerifyTurnstile();

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    if (honeypot) {
      toast({
        title: "Something went wrong",
        description: "Bot detected.",
        variant: "destructive",
        action: <ToastAction altText="Try again">Try again</ToastAction>,
      });
      return;
    }

    if (!token) {
      toast({
        title: "Something went wrong",
        description: "Please complete the bot verification.",
        variant: "destructive",
        action: <ToastAction altText="Try again">Try again</ToastAction>,
      });
      return;
    }

    try {
      await verifyToken(token);
    } catch {
      toast({
        title: "Something went wrong",
        description: "Bot verification failed.",
        variant: "destructive",
        action: <ToastAction altText="Try again">Try again</ToastAction>,
      });
      return;
    }

    mutate(data, {
      onSuccess: () => {
        router.push(`/confirmation_pending`);
        form.reset();
        setToken("");
      },
      onError: (error) => {
        // @ts-ignore
        const { errors } = error?.response?.data ?? {};
        toast({
          title: "Something went wrong",
          description: renderErrorList(errors),
          variant: "destructive",
          action: <ToastAction altText="Try again">Try again</ToastAction>,
        });
      },
    });
  };

  return (
    <div className="grid min-h-svh grid-cols-1 lg:grid-cols-[475px_1fr]">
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

      <div className="flex flex-col justify-center items-center relative w-full max-w-full">
        <div className="w-full flex justify-between items-center p-[40px] absolute top-0 left-0 right-0 max-[767px]:flex-col max-[767px]:items-center max-[767px]:gap-4">
          <Link href="/" title="HelpSite">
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
                name="full_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        placeholder="Full Name"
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
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        placeholder="Email"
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
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="Password"
                          {...field}
                          className="pr-10 focus-visible:ring-1 focus-visible:ring-blue-500"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => setShowPassword((prev) => !prev)}
                          className="absolute top-1/2 right-2 -translate-y-1/2 p-0 h-4 w-4 text-muted-foreground hover:text-foreground"
                          tabIndex={-1}
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Honeypot field (hidden from users) */}
              <div style={{ display: "none" }} aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  autoComplete="off"
                  tabIndex={-1}
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <Turnstile
                siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                onSuccess={(token) => setToken(token)}
                ref={ref}
              />

              <LoadingButton
                type="submit"
                className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition-colors"
                loading={isPending || isPendingVerify}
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
      </div>
    </div>
  );
};

export default SignupPage;
