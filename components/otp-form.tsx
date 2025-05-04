import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { z } from "zod";
import { LoadingButton } from "@/components/loading-button";

const otpSchema = z.object({
  code: z.string().length(6, "OTP must be 6 digits."),
});

type OtpFormValues = z.infer<typeof otpSchema>;

export function OtpForm() {
  const form = useForm<OtpFormValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      code: "",
    },
  });

  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = form;

  const code = watch("code");

  const onSubmit = (data: OtpFormValues) => {
    console.log("Submitted OTP:", data.code);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <InputOTP
        maxLength={6}
        value={code}
        onChange={(val) => setValue("code", val)}
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <div role="separator" className="text-muted-foreground">
          <span>-</span>
        </div>
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>

      {errors.code && (
        <p className="text-sm text-red-500">{errors.code.message}</p>
      )}

      <LoadingButton
        type="submit"
        className="bg-black text-white rounded-md px-4 py-2 hover:opacity-80"
      >
        Submit
      </LoadingButton>
    </form>
  );
}
