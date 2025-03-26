"use client";

import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import clsx from "clsx";

const schema = z.object({
  visibility: z.enum(["public", "hidden", "invited", "password", "jwt"]),
  password: z.string().optional(),
  secretKey: z.string().optional(),
  loginUrl: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export function PrivacyForm() {
  const {
    control,
    handleSubmit,
    register,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      visibility: "public",
    },
  });

  const visibility = watch("visibility");

  const onSubmit = (values: FormValues) => {
    console.log("Submitted:", values);
  };

  const optionBox =
    "flex items-start gap-3 border border-[#E4E4E7] hover:border-[#3B82F6] rounded-md p-4 transition-colors";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Controller
        control={control}
        name="visibility"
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
              <RadioGroupItem value="public" id="public" className="mt-1" />
              <div>
                <Label
                  htmlFor="public"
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
              <RadioGroupItem value="hidden" id="hidden" className="mt-1" />
              <div>
                <Label
                  htmlFor="hidden"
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
              <RadioGroupItem value="invited" id="invited" className="mt-1" />
              <div>
                <Label
                  htmlFor="invited"
                  className="text-sm font-medium text-[#18181B]"
                >
                  Visible to invited users only
                </Label>
                <p className="text-sm text-[#71717A] mt-1">
                  Users must be invited by email and log in to view.{" "}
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
              <RadioGroupItem value="password" id="password" className="mt-1" />
              <div className="w-full">
                <Label
                  htmlFor="password"
                  className="text-sm font-medium text-[#18181B]"
                >
                  Requires a shared password (or secret link)
                </Label>
                <p className="text-sm text-[#71717A] mt-1">
                  Anyone with this shared password can access your site.
                </p>

                {visibility === "password" && (
                  <div className="mt-3">
                    <Input
                      {...register("password")}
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
              <RadioGroupItem value="jwt" id="jwt" className="mt-1" />
              <div className="w-full">
                <Label
                  htmlFor="jwt"
                  className="text-sm font-medium text-[#18181B]"
                >
                  Requires a JWT (JSON Web Token) for SSO
                </Label>
                <p className="text-sm text-[#71717A] mt-1">
                  Write code on your server to generate a unique JWT for each
                  user.
                </p>

                {visibility === "jwt" && (
                  <div className="mt-3 space-y-4">
                    <div>
                      <Label
                        htmlFor="secretKey"
                        className="text-sm text-[#18181B] font-medium"
                      >
                        Secret Key
                      </Label>
                      <Input {...register("secretKey")} />
                    </div>
                    <div>
                      <Label
                        htmlFor="loginUrl"
                        className="text-sm text-[#18181B] font-medium"
                      >
                        Login URL (Optional)
                      </Label>
                      <Input {...register("loginUrl")} />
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

      <Button type="submit" className="bg-[#3B82F6] text-white">
        Save
      </Button>
    </form>
  );
}
