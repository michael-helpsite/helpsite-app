"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";

// ✅ Validation Schema
const profileSchema = z.object({
  fullName: z.string().min(3, "Full name must be at least 3 characters"),
  email: z.string().email("Invalid email"),
  newPassword: z.string().optional(),
  currentPassword: z.string().min(6, "Current password is required"),
});

export default function MyProfile() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: "",
      email: "",
      newPassword: "",
      currentPassword: "",
    },
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (data: any) => {
    setIsSubmitting(true);
    console.log("Updating Profile:", data);
    setTimeout(() => {
      setIsSubmitting(false);
    }, 2000);
  };

  return (
    <div className="bg-white max-w-full">
      {/* My Profile */}
      <h2 className="text-[#18181B] text-lg font-medium leading-[28px]">
        My Profile
      </h2>
      <p className="text-[#71717A] text-sm leading-[20px] pb-5">
        This is how others will see you on the site.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 pb-5">
        {/* Full Name */}
        <div>
          <Label className="text-[#18181B] text-sm font-medium leading-none">
            Full Name
          </Label>
          <Input {...register("fullName")} className="mt-2" />
          {errors.fullName && (
            <p className="text-red-500 text-xs mt-1">
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <Label className="text-[#18181B] text-sm font-medium leading-none">
            Email
          </Label>
          <Input {...register("email")} className="mt-2" />
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* New Password */}
        <div>
          <Label className="text-[#18181B] text-sm font-medium leading-none">
            New Password (leave blank if you don’t want to change)
          </Label>
          <Input
            type="password"
            {...register("newPassword")}
            className="mt-2"
          />
        </div>

        {/* Current Password */}
        <div>
          <Label className="text-[#18181B] text-sm font-medium leading-none">
            Current Password (required to confirm changes)
          </Label>
          <Input
            type="password"
            {...register("currentPassword")}
            className="mt-2"
          />
          {errors.currentPassword && (
            <p className="text-red-500 text-xs mt-1">
              {errors.currentPassword.message}
            </p>
          )}
        </div>

        {/* Update Button */}
        <Button
          type="submit"
          className="bg-[#3B82F6] text-white mt-4"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Updating..." : "Update"}
        </Button>
      </form>

      {/* Separator */}
      <Separator />

      {/* Two-Factor Authentication */}
      <div className="py-5">
        <h3 className="text-[#18181B] text-lg font-medium leading-[28px]">
          Two-Factor Authentication
        </h3>
        <p className="text-[#71717A] text-sm leading-[20px]">
          Two-factor authentication adds an additional layer of protection.
        </p>
        <Button className=" bg-[#F4F4F5] text-[#18181B] mt-4">Enable...</Button>
      </div>

      {/* Separator */}
      <Separator className="my-7" />

      {/* Delete Account */}
      <div className="pb-5">
        <h3 className="text-[#18181B] text-lg font-medium leading-[28px]">
          Delete Account
        </h3>
        <p className="text-[#71717A] text-sm leading-[20px]">
          You can permanently delete your account by clicking below. This action
          cannot be undone.
        </p>
        <Button className="bg-[#DC2626] text-white mt-4">
          Delete my account
        </Button>
      </div>
    </div>
  );
}
