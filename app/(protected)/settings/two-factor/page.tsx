"use client";

import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEnableTwoFactor } from "@/hooks/two-factors/useEnableTwoFactor";
import { useTwoFactor } from "@/hooks/two-factors/useTwoFactor";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
} from "@/components/ui/alert-dialog";
import Link from "next/link";

// ✅ Zod Schema for Validation
const twoFactorSchema = z.object({
  otp_attempt: z.string().regex(/^\d{6}$/, "Enter a valid 6-digit code"),
});

export default function TwoFactorAuthPage() {
  const { data: twoFactorData, isLoading, error } = useTwoFactor();
  // @ts-ignore
  const { mutate: enableTwoFactor, isLoading: isEnabling } =
    useEnableTwoFactor();
  const [qrCodeSvg, setQrCodeSvg] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // ✅ Pre-fill QR Code SVG
  useEffect(() => {
    if (twoFactorData?.qr_code) {
      setQrCodeSvg(twoFactorData.qr_code);
    }
  }, [twoFactorData]);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm({
    resolver: zodResolver(twoFactorSchema),
    mode: "onChange",
    defaultValues: { otp_attempt: "" },
  });

  const onSubmit = (formData: { otp_attempt: string }) => {
    enableTwoFactor(formData, {
      onSuccess: () => {
        setIsDialogOpen(true); // ✅ Show success alert dialog
        reset(); // Clear input field after success
      },
    });
  };

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Title */}
      <h1 className="text-[#18181B] text-lg font-medium leading-[28px]">
        Two-Factor Authentication
      </h1>
      <p className="text-[#71717A] text-sm leading-[20px]">
        Two-factor authentication adds an extra layer of security to your
        account by requiring a temporary verification code when you sign in.
      </p>

      {/* Step 1 */}
      <div>
        <h2 className="text-[#18181B] text-base font-normal leading-[24px]">
          1. Download your app
        </h2>
        <p className="text-[#71717A] text-sm leading-[20px]">
          If you haven&apos;t already, install a 2FA app like{" "}
          <Link
            href="https://support.google.com/accounts/answer/1066447"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500"
          >
            Google Authenticator
          </Link>{" "}
          or{" "}
          <Link
            href="https://1password.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500"
          >
            1Password
          </Link>
          .
        </p>
      </div>

      {/* Step 2 */}
      <div>
        <h2 className="text-[#18181B] text-base font-normal leading-[24px]">
          2. Scan the code
        </h2>
        <p className="text-[#71717A] text-sm leading-[20px]">
          Using your two-factor app, scan the QR code below.
        </p>
        <div className="py-4">
          {isLoading ? (
            <Skeleton className="w-[150px] h-[150px] rounded-md" />
          ) : error ? (
            <p className="text-red-500 text-sm">Failed to load QR code.</p>
          ) : qrCodeSvg ? (
            <div dangerouslySetInnerHTML={{ __html: qrCodeSvg }} />
          ) : (
            <p className="text-red-500 text-sm">Invalid QR code format.</p>
          )}
        </div>
      </div>

      {/* Step 3 */}
      <div>
        <h2 className="text-[#18181B] text-base font-normal leading-[24px]">
          3. Verify
        </h2>
        <p className="text-[#71717A] text-sm leading-[20px]">
          To enable two-factor authentication, enter your validation code.
        </p>

        {/* Form for Verification */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-xs">
          <label className="text-[#18181B] text-sm font-medium leading-none block mt-6">
            Verification Code
          </label>
          <Controller
            name="otp_attempt"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                className="rounded-md bg-white border border-[#E4E4E7] text-[#18181B] placeholder-gray-400"
                placeholder="6-digit code"
              />
            )}
          />
          {errors.otp_attempt && (
            <p className="text-red-500 text-xs">{errors.otp_attempt.message}</p>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-[#3B82F6] text-[#FAFAFA] rounded-md"
            disabled={!isValid || isEnabling}
          >
            {isEnabling ? "Enabling..." : "Enable Two-Factor Authentication"}
          </Button>
        </form>
      </div>

      {/* ✅ Success Alert Dialog */}
      <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <AlertDialogTrigger />
        <AlertDialogContent className="rounded-lg">
          <AlertDialogHeader>
            <AlertDialogTitle>
              Two-Factor Authentication Enabled
            </AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogDescription>
            You have successfully enabled two-factor authentication on your
            account.
          </AlertDialogDescription>
          <AlertDialogFooter>
            <Button onClick={() => setIsDialogOpen(false)}>OK</Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
