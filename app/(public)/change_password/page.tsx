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
import { Alert, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const formSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

const LoginPage = () => {
  const [error, setError] = useState("");
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  //const searchParams = useSearchParams();
  const [message] = useState<string | null>(null);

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
        router.push("/login");
      }
    }
  };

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
          <p className="text-xl font-semibold text-center text-gray-900">
            Change your password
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
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>New password</FormLabel>
                    <FormControl>
                      <Input type="password" {...field} />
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
                    <FormLabel>Confirm new password</FormLabel>
                    <FormControl>
                      <Input type="password" {...field} />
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
                  "Change my password"
                )}
              </Button>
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
              href="/resend_confirmation"
              className="text-[#3B82F6] text-sm leading-5 font-medium font-sans"
            >
              Didn't receive confirmation instructions?
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
