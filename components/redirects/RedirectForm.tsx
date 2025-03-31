"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const schema = z.object({
  redirect_from: z
    .string()
    .min(1, "Redirect from path is required")
    .regex(/^\/.*/, "Path must start with '/'"),
  redirect_to: z
    .string()
    .min(1, "Redirect to path is required")
    .regex(/^\/.*/, "Path must start with '/'"),
});

type RedirectFormValues = z.infer<typeof schema>;

export default function RedirectForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RedirectFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      redirect_from: "",
      redirect_to: "",
    },
  });

  const onSubmit = (values: RedirectFormValues) => {
    console.log("Redirect created:", values);
    // TODO: Hook into mutation or API
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 max-w-2xl mt-6"
    >
      <div className="flex gap-4 w-full">
        <div className="flex-1 space-y-1">
          <Label
            htmlFor="redirect_from"
            className="text-sm font-medium text-[#18181B] leading-none"
          >
            Redirect From
          </Label>
          <Input
              id="redirect_from"
              placeholder="/old-path"
              className="w-[300px]"
              {...register("redirect_from")}
          />
          {errors.redirect_from && (
            <p className="text-sm text-red-500">
              {errors.redirect_from.message}
            </p>
          )}
        </div>

        <div className="flex-1 space-y-1">
          <Label
            htmlFor="redirect_to"
            className="text-sm font-medium text-[#18181B] leading-none"
          >
            Redirect To
          </Label>
          <div className="flex gap-2">
            <Input
                id="redirect_to"
                placeholder="/articles/1234-new-path"
                className="w-[300px]"
                {...register("redirect_to")}
            />
            <Button
                type="submit"
                className="bg-[#3B82F6] text-white rounded-md h-10 px-4 text-sm font-medium whitespace-nowrap"
            >
              Create Redirect
            </Button>
          </div>
          {errors.redirect_to && (
            <p className="text-sm text-red-500">{errors.redirect_to.message}</p>
          )}
        </div>
      </div>
    </form>
  );
}
