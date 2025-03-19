"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// ✅ Zod schema for 6-digit validation
const twoFactorSchema = z.object({
  code: z.string().regex(/^\d{6}$/, "Enter a valid 6-digit code"),
});

export default function TwoFactorAuthPage() {
  const [qrCode, setQrCode] = useState("/qr-placeholder.png"); // Replace with actual QR Code URL

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(twoFactorSchema),
    mode: "onChange",
  });

  const onSubmit = (data: { code: string }) => {
    console.log("Verification Code Submitted:", data);
  };

  return (
    <div className="mx-auto space-y-6">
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
          <span className="text-blue-500">Google Authenticator</span> or{" "}
          <span className="text-blue-500">1Password</span>.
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
        <div className="flex justify-center py-4">
          <Image
            src={qrCode}
            width={150}
            height={150}
            alt="QR Code"
            className="border rounded-md shadow-sm"
          />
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
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <label className="text-[#18181B] text-sm font-medium leading-none block">
            Verification Code
          </label>
          <Input
            {...register("code")}
            className="rounded-md bg-white border border-[#E4E4E7] text-[#18181B] placeholder-gray-400"
            placeholder="6-digit code"
          />
          {errors.code && (
            <p className="text-red-500 text-xs">{errors.code.message}</p>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full bg-[#3B82F6] text-[#FAFAFA] rounded-md"
            disabled={!isValid}
          >
            Enable Two-Factor Authentication
          </Button>
        </form>
      </div>
    </div>
  );
}
