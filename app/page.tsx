"use client";

import { useEffect, useState } from "react";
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
import { AlertCircle, Dot } from "lucide-react";
import { useRouter } from "next/navigation";
import { LoadingButton } from "@/components/loading-button";
import { useFlashMessage } from "@/hooks/useFlashMessage";
import { FlashAlert } from "@/components/flash-alert";
import { usePreOtp } from "@/hooks/auth/usePreOtp";
import { renderErrorList } from "@/lib/formatter";
import { ToastAction } from "@/components/ui/toast";
import { useToast } from "@/hooks/use-toast";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Checkbox } from "@/components/ui/checkbox";

const STORAGE_KEY = "hs_remember_me"; // store checkbox state in localStorage

const formSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be 8 characters or longer"),
  otp_attempt: z.string().optional(),
  remember: z.boolean().optional().default(false),
});

const LoginPage = () => {
  const { toast } = useToast();
  const [error, setError] = useState("");
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [otpCheck, setOtpCheck] = useState(false);
  const { data: flashData } = useFlashMessage();

  const form = useForm<z.infer<typeof formSchema>>({
    defaultValues: {
      email: "",
      password: "",
      otp_attempt: "",
      remember: false,
    },
    resolver: zodResolver(formSchema),
  });

  // Load stored checkbox state on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored != null) {
        form.setValue("remember", stored === "1");
      }
    } catch {}
  }, [form]);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    const sub = form.watch((values, { name }) => {
      if (name === "remember") {
        try {
          localStorage.setItem(STORAGE_KEY, values.remember ? "1" : "0");
        } catch {}
      }
    });
    return () => sub.unsubscribe();
  }, [form]);

  const { mutate: preOtp, isPending } = usePreOtp();
  const otpValue = form.watch("otp_attempt");

  const onSubmitLogin = async (data: z.infer<typeof formSchema>) => {
    setLoading(true);
    setError("");

    // Optional: set a simple UI cookie mirroring the checkbox (for defaulting the checkbox later)
    try {
      document.cookie = `hs_remember_me=${data.remember ? "1" : "0"}; Max-Age=${
        60 * 60 * 24 * 60
      }; Path=/`;
    } catch {}

    const result = await signIn("credentials", {
      email: data.email,
      password: data.password,
      otp_attempt: data.otp_attempt,
      // IMPORTANT: Devise expects remember_me, not "remember"
      remember_me: data.remember ? "1" : "0",
      redirect: false,
    });

    if (result?.error) {
      setError(result?.error);
      setLoading(false);
    } else {
      const session = await getSession();
      setLoading(false);

      // @ts-ignore
      if (session?.site_id || session?.is_invited) {
        router.push(
          // @ts-ignore
          session.site_id
            ? // @ts-ignore
              `/sites/${session.site_id}/articles`
            : "/onboarding",
        );
      } else {
        router.push("/onboarding");
      }
    }
  };

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    // ✅ If "Remember me" is checked, skip preOtp entirely and let the server decide (it will skip OTP).
    if (data.remember) {
      await onSubmitLogin(data);
      return;
    }

    // Otherwise, do the pre-OTP probe once
    if (!otpCheck) {
      preOtp(
        { user: { email: data.email } },
        {
          onSuccess: (result: any) => {
            setOtpCheck(true);
            if (result.exists && result.two_factor_enabled) {
              setShowOtp(true);
            } else {
              onSubmitLogin(data);
            }
          },
          onError: (error) => {
            // @ts-ignore
            const { errors } = error?.response?.data || {};
            toast({
              title: "Something went wrong",
              description: renderErrorList(errors),
              variant: "destructive",
              action: <ToastAction altText="Try again">Try again</ToastAction>,
            });
          },
        },
      );
    } else {
      await onSubmitLogin(data);
    }
  };

  useEffect(() => {
    const trySubmit = async () => {
      if (otpValue?.length === 6) {
        const isValid = await form.trigger();
        if (isValid) {
          const data = form.getValues();
          await onSubmitLogin(data);
        }
      }
    };
    trySubmit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otpValue]);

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
          {error && (
            <Alert
              className="flex items-center space-x-2 mt-5 [&>svg]:top-3"
              variant="destructive"
            >
              <AlertCircle className="h-4 w-4 flex-shrink-0 self-center" />
              <AlertTitle
                className="flex-1"
                dangerouslySetInnerHTML={{ __html: error }}
              />
            </Alert>
          )}

          {flashData && <FlashAlert flashData={flashData} />}

          <Form {...form}>
            <form
              className="w-full space-y-6 mt-8"
              onSubmit={form.handleSubmit(onSubmit)}
            >
              {showOtp ? (
                <FormField
                  control={form.control}
                  name="otp_attempt"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex flex-col items-center text-center">
                        <FormLabel className="text-xl font-semibold">
                          Enter verification code
                        </FormLabel>
                        <p className="text-sm text-muted-foreground mb-5">
                          Check the authenticator app you set up (e.g. Google
                          Authenticator or 1Password) for your 6-digit code.
                          <br />
                          <em>We don’t send codes by email or SMS.</em>
                        </p>

                        <FormControl>
                          <InputOTP maxLength={6} autoFocus {...field}>
                            <InputOTPGroup>
                              <InputOTPSlot index={0} />
                              <InputOTPSlot index={1} />
                              <InputOTPSlot index={2} />
                            </InputOTPGroup>
                            <div
                              role="separator"
                              className="text-muted-foreground"
                            >
                              <Dot />
                            </div>
                            <InputOTPGroup>
                              <InputOTPSlot index={3} />
                              <InputOTPSlot index={4} />
                              <InputOTPSlot index={5} />
                            </InputOTPGroup>
                          </InputOTP>
                        </FormControl>

                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />
              ) : (
                <>
                  <div>
                    <p className="text-xl font-semibold text-center text-gray-900">
                      Sign in to your account
                    </p>
                    <p className="text-sm text-center text-gray-500 mt-2">
                      Enter your email below to login to your account.
                    </p>
                  </div>
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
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
                            className="focus-visible:ring-1 focus-visible:ring-blue-500"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {/* Remember Me */}
                  <FormField
                    control={form.control}
                    name="remember"
                    render={({ field }) => (
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={(v) => field.onChange(Boolean(v))}
                            id="remember"
                            className="h-5 w-5 rounded-sm border border-blue-400 data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500 data-[state=checked]:text-white focus-visible:ring-1 focus-visible:ring-blue-500"
                          />
                        </FormControl>
                        <FormLabel
                          htmlFor="remember"
                          className="text-sm font-normal cursor-pointer"
                        >
                          Remember me
                        </FormLabel>
                      </FormItem>
                    )}
                  />
                </>
              )}

              <LoadingButton
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-md flex justify-center items-center transition-colors"
                loading={loading || isPending}
              >
                Sign in
              </LoadingButton>
            </form>
          </Form>

          {!showOtp && (
            <p className="text-sm text-center mt-5">
              Don’t have an account?
              <Link href="/signup" className="ml-1 text-link-blue underline">
                Sign up
              </Link>
            </p>
          )}

          <p className="text-sm text-center mt-5">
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
