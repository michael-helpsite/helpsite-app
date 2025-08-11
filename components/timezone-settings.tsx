"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { useUser } from "@/hooks/users/useUser";
import { useUpdateUser } from "@/hooks/users/useUpdateUser";
import { useQueryClient } from "@tanstack/react-query";
import { ToastAction } from "@/components/ui/toast";
import { renderErrorList } from "@/lib/formatter";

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

export default function TimezoneSettings() {
  const { toast } = useToast();
  const { data: user } = useUser();
  const { mutate: updateUser } = useUpdateUser();
  const queryClient = useQueryClient();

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
  const initializedRef = useRef(false);

  // prime local state from server (no save)
  useEffect(() => {
    if (!user) return;
    const serverTZ = user.time_zone || user.timezone || localTZ;
    const serverAuto =
      typeof user?.auto_time_zone === "boolean"
        ? user.auto_time_zone
        : typeof user?.auto_time_zone === "boolean"
          ? user.auto_time_zone
          : true;

    setTimeZone(serverTZ);
    setAutoLocalTZ(serverAuto);
    initializedRef.current = true;
  }, [user, localTZ]);

  const saveTimeZone = (payload: Record<string, any>) => {
    setSavingTZ(true);
    updateUser(payload, {
      onSuccess: () => {
        setSavingTZ(false);
        toast({ title: "Saved", description: "Time zone preference updated." });
        queryClient.refetchQueries({ queryKey: ["user"] });
      },
      // @ts-ignore
      onError: (error: any) => {
        setSavingTZ(false);
        const { errors } = error?.response?.data || {};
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
    if (!initializedRef.current) return;

    const nextAuto = checked;
    const nextTZ = checked ? localTZ : timeZone;

    const serverTZ = user?.time_zone || user?.timezone || localTZ;
    const serverAuto =
      typeof user?.auto_time_zone === "boolean"
        ? user.auto_time_zone
        : typeof user?.auto_time_zone === "boolean"
          ? user.auto_time_zone
          : true;

    setAutoLocalTZ(nextAuto);
    if (checked) setTimeZone(localTZ);

    if (nextAuto === serverAuto && nextTZ === serverTZ) return;
    saveTimeZone({ user: { time_zone: nextTZ, auto_time_zone: nextAuto } });
  };

  const onChangeSelectTZ = (value: string) => {
    if (!initializedRef.current) return;
    if (value === timeZone) return;

    setTimeZone(value);

    const serverTZ = user?.time_zone || user?.timezone || localTZ;
    const serverAuto =
      typeof user?.auto_time_zone === "boolean"
        ? user.auto_time_zone
        : typeof user?.auto_time_zone === "boolean"
          ? user.auto_time_zone
          : true;

    // Only persist if it’s a real change from server view or if auto was on
    if (value === serverTZ && serverAuto === false) return;

    saveTimeZone({ user: { time_zone: value, auto_time_zone: false } });
  };

  return (
    <div className="pt-3">
      <Separator />
      <div className="pt-5">
        <Label className="text-[#18181B] text-md font-medium leading-none">
          Time zone
        </Label>

        <div className="mt-2">
          <Select
            value={timeZone}
            onValueChange={onChangeSelectTZ}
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
  );
}
