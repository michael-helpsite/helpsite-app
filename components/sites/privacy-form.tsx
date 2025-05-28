"use client";

import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useUpdatePrivacy } from "@/hooks/privacy/useUpdatePrivacy";
import { useParams } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { LoadingButton } from "@/components/loading-button";
import { ToastAction } from "@/components/ui/toast";
import { renderErrorList } from "@/lib/formatter";
import { Copy } from "lucide-react";
import { useState } from "react";

const schema = z.object({
  mode: z.enum([
    "publicly_accessible",
    "publicly_accessible_except_robots",
    "requires_account_login",
    "shared_password",
    "use_jwt",
  ]),
  shared_password: z.string().optional(),
  login_url: z.string().optional(),
  jwt_secret: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

interface PrivacyFormProps {
  initialData?: any;
}

export function PrivacyForm({ initialData }: PrivacyFormProps) {
  const { toast } = useToast();
  const { siteId } = useParams();
  const { mutate: updatePrivacy, isPending } = useUpdatePrivacy(Number(siteId));
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [copiedField, setCopiedField] = useState<"jwt" | "link" | null>(null);

  console.log(initialData);

  const { control, handleSubmit, register, watch } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      mode: initialData?.mode || "publicly_accessible",
      shared_password: initialData?.shared_password || "",
      login_url: initialData?.login_url || "",
      jwt_secret: initialData?.jwt_secret || "",
    },
  });

  const mode = watch("mode");
  const sharedPassword = watch("shared_password");
  const jwtSecret = watch("jwt_secret");

  const onSubmit = (values: FormValues) => {
    updatePrivacy(values, {
      onSuccess: () => {
        toast({
          title: "Privacy updated",
          description: "Privacy was successfully updated.",
        });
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
    });
  };

  const copyToClipboard = (value: string, label: "jwt" | "link") => {
    navigator.clipboard.writeText(value).then(() => {
      setCopiedField(label);
      toast({ title: "Copied to clipboard!" });
      setTimeout(() => setCopiedField(null), 1500);
    });
  };

  const getOptionBox = (selected: boolean) =>
    `flex items-start gap-3 rounded-md p-4 transition-colors ${
      selected
        ? "border border-[#60A5FA]"
        : "border border-[#E4E4E7] hover:border-[#60A5FA]"
    }`;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Controller
        control={control}
        name="mode"
        render={({ field }) => (
          <RadioGroup
            value={field.value}
            onValueChange={field.onChange}
            className="space-y-4"
          >
            <p className="text-[#18181B] text-base font-medium leading-none font-sans">
              Publicly available
            </p>

            <div className={getOptionBox(mode === "publicly_accessible")}>
              <RadioGroupItem
                value="publicly_accessible"
                id="publicly_accessible"
                className="text-[#3B82F6] border-[#3B82F6] [&_svg]:fill-[#3B82F6] mt-1"
              />
              <div>
                <Label
                  htmlFor="publicly_accessible"
                  className="text-sm font-medium text-[#18181B]"
                >
                  Visible to search engines
                </Label>
                <p className="text-sm text-[#71717A] mt-1">
                  Easily found by anyone.
                </p>
              </div>
            </div>

            <div
              className={getOptionBox(
                mode === "publicly_accessible_except_robots",
              )}
            >
              <RadioGroupItem
                value="publicly_accessible_except_robots"
                id="publicly_accessible_except_robots"
                className="text-[#3B82F6] border-[#3B82F6] [&_svg]:fill-[#3B82F6] mt-1"
              />
              <div>
                <Label
                  htmlFor="publicly_accessible_except_robots"
                  className="text-sm font-medium text-[#18181B]"
                >
                  Hidden from search engines
                </Label>
                <p className="text-sm text-[#71717A] mt-1">
                  Can still be accessed by anyone with your URL.
                </p>
              </div>
            </div>

            <p className="text-[#18181B] text-base font-medium leading-none font-sans">
              Private
            </p>

            <div className={getOptionBox(mode === "requires_account_login")}>
              <RadioGroupItem
                value="requires_account_login"
                id="requires_account_login"
                className="text-[#3B82F6] border-[#3B82F6] [&_svg]:fill-[#3B82F6] mt-1"
              />
              <div>
                <Label
                  htmlFor="requires_account_login"
                  className="text-sm font-medium text-[#18181B]"
                >
                  Visible to invited users only
                </Label>
                <p className="text-sm text-[#71717A] mt-1">
                  Users must be invited by email and log in to view.
                </p>
                <div className="mt-2">
                  <Link
                    href="/settings/team"
                    className="text-sm text-[#3B82F6]"
                  >
                    Invite & manage users
                  </Link>
                </div>
              </div>
            </div>

            <div className={getOptionBox(mode === "shared_password")}>
              <RadioGroupItem
                value="shared_password"
                id="shared_password"
                className="text-[#3B82F6] border-[#3B82F6] [&_svg]:fill-[#3B82F6] mt-1"
              />
              <div className="w-full">
                <Label
                  htmlFor="shared_password"
                  className="text-sm font-medium text-[#18181B]"
                >
                  Requires a shared password (or secret link)
                </Label>
                <p className="text-sm text-[#71717A] mt-1">
                  Anyone with this shared password can access your site.
                </p>

                {mode === "shared_password" && (
                  <div className="mt-2 space-y-3">
                    <Input
                      {...register("shared_password")}
                      placeholder="Enter shared password"
                    />
                    <div className="relative">
                      <Label htmlFor="shared_link">Secret Link</Label>
                      <Input
                        id="shared_link"
                        readOnly
                        className="pr-10 mt-1"
                        value={`${initialData?.public_url}?pw=${sharedPassword || "SharedPassword"}`}
                      />
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        onClick={() =>
                          copyToClipboard(
                            `${initialData?.public_url}m?pw=${sharedPassword || "SharedPassword"}`,
                            "link",
                          )
                        }
                        className="absolute right-1 top-1/3 mt-2"
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className={getOptionBox(mode === "use_jwt")}>
              <RadioGroupItem
                value="use_jwt"
                id="use_jwt"
                className="text-[#3B82F6] border-[#3B82F6] [&_svg]:fill-[#3B82F6] mt-1"
              />
              <div className="w-full">
                <Label
                  htmlFor="use_jwt"
                  className="text-sm font-medium text-[#18181B]"
                >
                  Requires a JWT (JSON Web Token) for SSO
                </Label>
                <p className="text-sm text-[#71717A] mt-1">
                  Write code on your server to generate a unique JWT for each
                  user.
                </p>

                {mode === "use_jwt" && (
                  <div className="mt-3 space-y-4">
                    <div className="relative">
                      <Label htmlFor="jwt_secret">Secret Key</Label>
                      <Input
                        {...register("jwt_secret")}
                        id="jwt_secret"
                        className="pr-10"
                        placeholder="Enter JWT secret"
                      />
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        onClick={() => copyToClipboard(jwtSecret || "", "jwt")}
                        className="absolute right-1 top-1/3 mt-1"
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>

                    <div>
                      <Label htmlFor="login_url">Login URL (optional)</Label>
                      <Input
                        {...register("login_url")}
                        id="login_url"
                        placeholder="https://yoursite.com/login"
                      />
                    </div>
                    <p className="text-sm text-muted-foreground pb-3">
                      If present, users will be redirected to this URL if the
                      JWT is missing, invalid, or expired.
                    </p>
                    <a
                      href="https://help.helpsite.com/articles/53761-private-site-authentication-with-jwt-for-sso"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#3B82F6] font-sans text-sm font-medium leading-5"
                    >
                      Documentation
                    </a>
                  </div>
                )}
              </div>
            </div>
          </RadioGroup>
        )}
      />

      <LoadingButton
        type="submit"
        className="bg-[#3B82F6] text-white hover:bg-blue-600 transition-colors"
        disabled={isPending}
      >
        Save
      </LoadingButton>
    </form>
  );
}
