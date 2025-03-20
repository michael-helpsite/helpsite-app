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
import { signIn, getSession } from "next-auth/react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, Loader2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const formSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

const LoginPage = () => {
  const [error, setError] = useState("");
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const [message, setMessage] = useState<string | null>(null);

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

      // @ts-ignore
      if (session?.site_id) {
        // @ts-ignore
        router.push(`/sites/${session.site_id}/articles`);
        setLoading(false);
      } else {
        router.push("/login"); // Or another fallback page
      }
    }
  };

  useEffect(() => {
    const msg = searchParams.get("callbackUrl");
    if (msg) {
      setMessage("You need to sign in or sign up before continuing.");
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 p-6 relative">
      <div className="absolute top-6 left-6">
        <Image
          src="/images/logos/helpsite-logo.svg"
          alt="Logo"
          width={94}
          height={24}
        />
      </div>
      <div className="max-w-sm w-full flex flex-col items-center">
        <p className="text-xl font-semibold text-center text-gray-900">
          Sign in to your account
        </p>
        <p className="text-sm text-center text-gray-500 mt-2">
          Enter your email below to login to your account.
        </p>

        {error && (
          <Alert
            variant="destructive"
            className="flex items-center space-x-2 mt-5"
          >
            <AlertCircle className="h-4 w-4 flex-shrink-0 self-center" />
            <AlertDescription className="flex-1">{error}</AlertDescription>
          </Alert>
        )}

        {message && (
          <Alert
            variant="destructive"
            className="flex items-center space-x-2 mb-4 mt-5"
          >
            <AlertCircle className="h-4 w-4 flex-shrink-0 self-center" />
            <AlertDescription className="flex-1">{message}</AlertDescription>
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
                    <Link href="#" className="text-sm text-link-blue">
                      Forgot your password?
                    </Link>
                  </div>
                  <FormControl>
                    <Input type="password" placeholder="Password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="w-full bg-blue-500 text-white py-2 rounded-md flex justify-center items-center"
              disabled={loading}
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                "Sign in"
              )}
            </Button>
          </form>
        </Form>

        <p className="text-sm text-center mt-5">
          Don’t have an account?
          <Link href="#" className="ml-1 text-link-blue">
            Sign up
          </Link>
        </p>

        <p className="text-sm text-center mt-3">
          <Link href="#" className="ml-1 text-link-blue">
            Didn’t receive confirmation instructions?
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
