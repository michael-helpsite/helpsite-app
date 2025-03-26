"use client";

import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useUpdatePrivacy } from "@/hooks/privacy/useUpdatePrivacy";
import { useParams } from "next/navigation";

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
});

type FormValues = z.infer<typeof schema>;

interface PrivacyFormProps {
  initialData?: Partial<FormValues>;
}

export function PrivacyForm({ initialData }: PrivacyFormProps) {
  const { siteId } = useParams();
  const { mutate: updatePrivacy, isLoading } = useUpdatePrivacy(Number(siteId));

  const {
    control,
    handleSubmit,
    register,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      mode: initialData?.mode || "publicly_accessible",
      shared_password: initialData?.shared_password || "",
      login_url: initialData?.login_url || "",
    },
  });

  const mode = watch("mode");

  const onSubmit = (values: FormValues) => {
    updatePrivacy(values);
  };

  const optionBox =
    "flex items-start gap-3 border border-[#E4E4E7] hover:border-[#3B82F6] rounded-md p-4 transition-colors";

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

            <div className={optionBox}>
              <RadioGroupItem
                value="publicly_accessible"
                id="publicly_accessible"
                className="mt-1"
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

            <div className={optionBox}>
              <RadioGroupItem
                value="publicly_accessible_except_robots"
                id="publicly_accessible_except_robots"
                className="mt-1"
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

            <div className={optionBox}>
              <RadioGroupItem
                value="requires_account_login"
                id="requires_account_login"
                className="mt-1"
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
                    className="text-sm text-indigo-500"
                  >
                    Invite & manage users
                  </Link>
                </div>
              </div>
            </div>

            <div className={optionBox}>
              <RadioGroupItem
                value="shared_password"
                id="shared_password"
                className="mt-1"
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
                  <div className="mt-3">
                    <Input
                      {...register("shared_password")}
                      placeholder="Shared Password"
                    />
                    <p className="text-sm text-muted-foreground mt-2">
                      Or share a secret link: <br />
                      https://yoursite.helpsite.com?pw=SharedPassword
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className={optionBox}>
              <RadioGroupItem value="use_jwt" id="use_jwt" className="mt-1" />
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
                    <div>
                      <Label
                        htmlFor="secretKey"
                        className="text-sm text-[#18181B] font-medium"
                      >
                        Secret Key
                      </Label>
                      <Input {...register("shared_password")} id="secretKey" />
                    </div>
                    <div>
                      <Label
                        htmlFor="loginUrl"
                        className="text-sm text-[#18181B] font-medium"
                      >
                        Login URL (Optional)
                      </Label>
                      <Input {...register("login_url")} id="loginUrl" />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      If present, users will be redirected to this URL if the
                      JWT is missing, invalid, or expired.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </RadioGroup>
        )}
      />

      <Button
        type="submit"
        className="bg-[#3B82F6] text-white"
        disabled={isLoading}
      >
        {isLoading ? "Saving..." : "Save"}
      </Button>
    </form>
  );
}
