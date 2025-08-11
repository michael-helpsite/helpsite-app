"use client";

import { useEffect, useMemo, useState } from "react";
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
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

/* ---------- helpers for pretty GMT label ---------- */
const getOffsetLabel = (tz: string) => {
  try {
    const now = new Date();
    const parts =
      new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        timeZoneName: "shortOffset",
      }).formatToParts(now) || [];
    const raw = parts.find((p) => p.type === "timeZoneName")?.value || "GMT";
    // raw examples: "GMT+8", "GMT-5", "GMT"
    const sign = raw.includes("-") ? "-" : "+";
    const hasOffset = /GMT[+-]\d+/.test(raw);
    const hoursNum = hasOffset ? Number(raw.replace("GMT", "")) : 0;
    const hoursAbs = Math.abs(hoursNum);
    const pretty = hasOffset
      ? `GMT${sign}${String(hoursAbs).padStart(2, "0")}:00`
      : "GMT";
    const region = tz.split("/")[1]?.replace(/_/g, " ") || tz;
    return `(${pretty}) ${region}`;
  } catch {
    return tz;
  }
};

const profileSchema = z.object({
  full_name: z.string().min(3, "Full name must be at least 3 characters"),
  email: z.string().email("Invalid email"),
  password: z.string().optional(),
  current_password: z.string().min(6, "Current password is required"),
});

export default function MyProfile() {
  const { toast } = useToast();
  const { data: user, isLoading, error } = useUser();
  const { mutate: updateUser, isPending } = useUpdateUser();
  const {
    mutateAsync: disableTwoFactor,
    isPending: isEnablingDisableTwoFactor,
  } = useDisableTwoFactor();
  const queryClient = useQueryClient();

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

  /* ---------- timezone state ---------- */
  const localTZ = useMemo(
    () => Intl.DateTimeFormat().resolvedOptions().timeZone,
    [],
  );

  const supportedTimeZones: string[] = useMemo(() => {
    // @ts-ignore (Node < v20 polyfill)
    const list = Intl.supportedValuesOf?.("timeZone");
    return Array.isArray(list) && list.length
      ? list
      : [
        "UTC",
        "America/Los_Angeles",
        "America/New_York",
        "Europe/London",
        "Europe/Paris",
        "Asia/Manila",
        "Asia/Singapore",
        "Asia/Tokyo",
        "Australia/Sydney",
      ];
  }, []);

  const [timeZone, setTimeZone] = useState<string>(localTZ);
  const [autoLocalTZ, setAutoLocalTZ] = useState<boolean>(true);
  const [savingTZ, setSavingTZ] = useState<boolean>(false);

  useEffect(() => {
    if (user) {
      setValue("full_name", user.full_name || "");
      setValue("email", user.email || "");

      setTimeZone(user.time_zone || user.timezone || localTZ);
      setAutoLocalTZ(
        typeof user?.auto_timezone === "boolean"
          ? user.auto_timezone
          : typeof user?.auto_time_zone === "boolean"
            ? user.auto_time_zone
            : true,
      );
    }
  }, [user, setValue, localTZ]);

  const onSubmit = (formData: any) => {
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

  /* ---------- timezone saving helpers ---------- */
  const saveTimeZone = (payload: Record<string, any>) => {
    setSavingTZ(true);
    updateUser(payload, {
      onSuccess: () => {
        setSavingTZ(false);
        toast({ title: "Saved", description: "Time zone preference updated." });
      },
      onError: (error) => {
        setSavingTZ(false);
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

  const onToggleAutoLocal = (checked: boolean) => {
    setAutoLocalTZ(checked);
    const next = checked ? localTZ : timeZone;
    if (checked) setTimeZone(localTZ);
    // adjust keys if your API uses different ones
    saveTimeZone({ user: { time_zone: next, auto_timezone: checked } });
  };

  const onChangeSelectTZ = (value: string) => {
    setTimeZone(value);
    saveTimeZone({ user: { time_zone: value, auto_timezone: false } });
  };

  if (error) return <ErrorMessage error={error} resource="account" />;

  return (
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

            {/* ---------- Time zone selector (auto-save) ---------- */}
            <div className="pt-3">
              <Separator />
              <div className="pt-5">
                <Label className="text-[#18181B] text-md font-medium leading-none">
                  Time zone
                </Label>

                <div className="mt-2">
                  <Select
                    value={timeZone}
                    onValueChange={(val) => onChangeSelectTZ(val)}
                    disabled={autoLocalTZ}
                  >
                    <SelectTrigger className="w-full border border-[#E4E4E7] text-[#18181B] disabled:opacity-60 disabled:cursor-not-allowed">
                      <SelectValue placeholder="Select time zone" />
                    </SelectTrigger>
                    <SelectContent className="max-h-[300px] overflow-y-auto">
                      {supportedTimeZones.map((tz) => (
                        <SelectItem key={tz} value={tz}>
                          {getOffsetLabel(tz)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <Checkbox
                    id="auto-tz"
                    checked={autoLocalTZ}
                    onCheckedChange={(v) => onToggleAutoLocal(Boolean(v))}
                    className="h-4 w-4 rounded-sm border border-blue-400 data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500 data-[state=checked]:text-white [&_svg]:scale-90"
                  />
                  <label
                    htmlFor="auto-tz"
                    className="text-sm text-[#18181B] select-none cursor-pointer"
                  >
                    Automatically set to local timezone
                  </label>

                  {savingTZ && (
                    <span className="ml-2 text-xs text-[#71717A]">Saving…</span>
                  )}
                </div>
              </div>
            </div>
            {/* ---------- End Time zone selector ---------- */}
          </form>

          <Separator />

          {/* Two-Factor Authentication */}
          <div className="py-5 pt-6">
            <h3 className="text-[#18181B] text-lg font-medium leading-[28px]">
              Two-Factor Authentication
            </h3>
            <p className="text-[#71717A] text-sm leading-[20px]">
              Two-factor authentication adds an additional layer of protection.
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

          {/* Delete Account */}
          <div className="pb-5">
            <h3 className="text-[#18181B] text-lg font-medium leading-[28px]">
              Delete Account
            </h3>
            <p className="text-[#71717A] text-sm leading-[20px]">
              You can permanently delete your account by clicking below. This
              action cannot be undone.
            </p>
            <DeleteAccountModal />
          </div>
        </>
      )}
    </div>
  );
}
