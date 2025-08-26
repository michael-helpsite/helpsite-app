"use client";

import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useUser } from "@/hooks/users/useUser";
import { useUpdateUser } from "@/hooks/users/useUpdateUser";
import DeleteAccountModal from "@/components/delete-account-modal";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { Loader2Icon } from "lucide-react";
import { LoadingButton } from "@/components/loading-button";
import { ToastAction } from "@/components/ui/toast";
import { renderErrorList } from "@/lib/formatter";
import { ErrorMessage } from "@/components/error-message";
import { useDisableTwoFactor } from "@/hooks/two-factors/useDisableTwoFactor";
import { useQueryClient } from "@tanstack/react-query";
import { useGetAccountPlan } from "@/hooks/accounts/useGetAccountPlan";
import ActiveSubscriptionModal from "./active-subscription-modal";
import TimezoneSettings from "@/components/timezone-settings";

const profileSchema = z.object({
  full_name: z.string().min(3, "Full name must be at least 3 characters"),
  email: z.string().email("Invalid email"),
  password: z.string().optional(),
  current_password: z.string().min(6, "Current password is required"),
});

type ProfileForm = z.infer<typeof profileSchema>;

export default function MyProfile() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: accountPlan } = useGetAccountPlan();
  const { data: user, isLoading, error } = useUser();
  const { mutate: updateUser, isPending } = useUpdateUser();

  const {
    mutateAsync: disableTwoFactor,
    isPending: isEnablingDisableTwoFactor,
  } = useDisableTwoFactor();

  // Single state to control whichever modal should show
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      full_name: "",
      email: "",
      password: "",
      current_password: "",
    },
  });

  useEffect(() => {
    if (user) {
      setValue("full_name", user.full_name || "");
      setValue("email", user.email || "");
    }
  }, [user, setValue]);

  const onSubmit = (formData: ProfileForm) => {
    updateUser(formData, {
      onSuccess: () => {
        toast({
          title: "Profile Updated",
          description: "You updated your account successfully.",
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

  const handleDisableOTP = async () => {
    try {
      // If your hook requires a userId, pass it; otherwise remove arg.
      await disableTwoFactor(user.id);

      toast({
        title: "Profile Updated",
        description: "You updated your account successfully.",
      });

      queryClient.refetchQueries({ queryKey: ["user"] });
    } catch (error: any) {
      const errors = error?.response?.data?.errors;
      toast({
        title: "Something went wrong",
        description: renderErrorList(errors),
        variant: "destructive",
        action: <ToastAction altText="Try again">Try again</ToastAction>,
      });
    }
  };

  if (error) return <ErrorMessage error={error} resource="account" />;

  return (
    <>
      <div className="bg-white max-w-xl">
        <h2 className="text-[#18181B] text-lg font-medium leading-[28px]">
          My Profile
        </h2>
        <p className="text-[#71717A] text-sm leading-[20px] pb-5">
          This is how others will see you on the site.
        </p>

        {isLoading ? (
          <Loader2Icon className="animate-spin" />
        ) : (
          <>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 pb-5">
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
              <LoadingButton
                type="submit"
                className="bg-[#3B82F6] text-white mt-4 hover:bg-blue-600 transition-colors"
                loading={isPending}
              >
                Update
              </LoadingButton>
            </form>

            <Separator />

            {/* Two-Factor Authentication */}
            <div className="py-5">
              <h3 className="text-[#18181B] text-lg font-medium leading-[28px]">
                Two-Factor Authentication
              </h3>
              <p className="text-[#71717A] text-sm leading-[20px]">
                Two-factor authentication adds an additional layer of
                protection.
              </p>
              {user?.otp_required_for_login ? (
                <LoadingButton
                  variant="outline"
                  className="text-[#DC2626] mt-4 transition-colors"
                  onClick={handleDisableOTP}
                  loading={isEnablingDisableTwoFactor}
                >
                  Disable authentication
                </LoadingButton>
              ) : (
                <Link href="/settings/two-factor" passHref>
                  <Button
                    variant="outline"
                    className="text-[#18181B] mt-4 transition-colors"
                  >
                    Enable authentication
                  </Button>
                </Link>
              )}
            </div>

            <Separator className="my-7" />

            <TimezoneSettings />

            <Separator className="my-7" />

            {/* Delete Account */}
            <div className="pb-5">
              <h3 className="text-[#18181B] text-lg font-medium leading-[28px]">
                Delete Account
              </h3>
              <p className="text-[#71717A] text-sm leading-[20px]">
                You can permanently delete your account by clicking below. This
                action cannot be undone.
              </p>

              <Button
                variant="destructive"
                className="bg-[#DC2626] text-white mt-4"
                onClick={() => setIsDeleteModalOpen(true)}
              >
                Delete my account
              </Button>
            </div>
          </>
        )}
      </div>

      {/* Conditionally render correct modal based on account plan */}
      {accountPlan?.subscription ? (
        <ActiveSubscriptionModal
          accountId={accountPlan?.account_id}
          subscriptionId={accountPlan?.subscription?.id}
          open={isDeleteModalOpen}
          onOpenChange={setIsDeleteModalOpen}
        />
      ) : (
        <DeleteAccountModal
          open={isDeleteModalOpen}
          onOpenChange={setIsDeleteModalOpen}
        />
      )}
    </>
  );
}
