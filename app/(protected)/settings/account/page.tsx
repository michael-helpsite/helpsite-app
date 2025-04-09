"use client";

import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useUser } from "@/hooks/users/useUser";
import { useUpdateUser } from "@/hooks/users/useUpdateUser";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import { Loader2 } from "lucide-react";
import DeleteAccountModal from "@/components/delete-account-modal";
import Link from "next/link";

// ✅ Validation Schema
const profileSchema = z.object({
  full_name: z.string().min(3, "Full name must be at least 3 characters"),
  email: z.string().email("Invalid email"),
  password: z.string().optional(),
  current_password: z.string().min(6, "Current password is required"),
});

export default function MyProfile() {
  const { data: user, isLoading } = useUser();
  // @ts-ignore
  const { mutate: updateUser, isLoading: isUpdating } = useUpdateUser();

  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      full_name: "",
      email: "",
      password: "",
      current_password: "",
    },
  });

  // ✅ Prepopulate form when user data is available
  useEffect(() => {
    if (user) {
      setValue("full_name", user.full_name || "");
      setValue("email", user.email || "");
    }
  }, [user, setValue]);

  const onSubmit = (formData: any) => {
    updateUser(formData, {
      onSuccess: () => {
        setShowSuccessDialog(true); // Show success alert
      },
      onError: (error) => {
        console.error("Failed to update profile:", error);
      },
    });
  };

  return (
    <div className="bg-white max-w-xl">
      {/* My Profile */}
      <h2 className="text-[#18181B] text-lg font-medium leading-[28px]">
        My Profile
      </h2>
      <p className="text-[#71717A] text-sm leading-[20px] pb-5">
        This is how others will see you on the site.
      </p>

      {isLoading ? (
        <div className="space-y-5 pb-5">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-10 w-1/2" />
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 pb-5">
          {/* Full Name */}
          <div>
            <Label className="text-[#18181B] text-sm font-medium leading-none">
              Full Name
            </Label>
            <Controller
              name="full_name"
              control={control}
              render={({ field }) => <Input {...field} className="mt-2" />}
            />
            {errors.full_name && (
              <p className="text-red-500 text-xs mt-1">
                {errors.full_name.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <Label className="text-[#18181B] text-sm font-medium leading-none">
              Email
            </Label>
            <Controller
              name="email"
              control={control}
              render={({ field }) => <Input {...field} className="mt-2" />}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* New Password */}
          <div>
            <Label className="text-[#18181B] text-sm font-medium leading-none">
              New Password (leave blank if you don’t want to change)
            </Label>
            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <Input type="password" {...field} className="mt-2" />
              )}
            />
          </div>

          {/* Current Password */}
          <div>
            <Label className="text-[#18181B] text-sm font-medium leading-none">
              Current Password (required to confirm changes)
            </Label>
            <Controller
              name="current_password"
              control={control}
              render={({ field }) => (
                <Input type="password" {...field} className="mt-2" />
              )}
            />
            {errors.current_password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.current_password.message}
              </p>
            )}
          </div>

          {/* Update Button */}
          <Button
            type="submit"
            className="bg-[#3B82F6] text-white mt-4"
            disabled={isUpdating}
          >
            {isUpdating ? (
              <Loader2 className="animate-spin w-5 h-5" />
            ) : (
              "Update"
            )}
          </Button>
        </form>
      )}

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
        <Link href="/settings/two-factor" passHref>
          <Button className=" bg-[#F4F4F5] text-[#18181B] mt-4">
            Enable...
          </Button>
        </Link>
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
        <DeleteAccountModal />
      </div>

      {/* ✅ Success Alert Dialog */}
      <AlertDialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Profile Updated</AlertDialogTitle>
            <AlertDialogDescription>
              You updated your account successfully.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setShowSuccessDialog(false)}>
              OK
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
