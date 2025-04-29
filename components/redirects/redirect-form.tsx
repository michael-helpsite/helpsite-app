"use client";

import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCreateRedirect } from "@/hooks/redirects/useCreateRedirect";
import { LoadingButton } from "@/components/loading-button";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { ToastAction } from "@/components/ui/toast";
import { renderErrorList } from "@/lib/formatter";

const schema = z.object({
  redirect_from: z.string().min(1, "Redirect from path is required"),
  redirect_to: z.string().min(1, "Redirect to path is required"),
});

type RedirectFormValues = z.infer<typeof schema>;

interface RedirectFormProps {
  siteId: any;
}

export default function RedirectForm({ siteId }: RedirectFormProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { mutate: createRedirect, isPending } = useCreateRedirect(siteId);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RedirectFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      redirect_from: "",
      redirect_to: "",
    },
  });

  const onSubmit = async (values: RedirectFormValues) => {
    const { redirect_from, redirect_to } = values;
    createRedirect(
      { from: redirect_from, to: redirect_to },
      {
        onSuccess: () => {
          toast({
            title: "Redirect created",
            description: "Redirect was successfully created.",
          });
          reset();

          queryClient.invalidateQueries({
            queryKey: ["site", siteId, "redirects"],
          });
        },
        onError: (error) => {
          // @ts-ignore
          const { errors } = error?.response?.data;
          toast({
            title: "Something went wrong",
            description:
              Array.isArray(errors) && errors.length > 0
                ? renderErrorList(errors)
                : "Error",
            variant: "destructive",
            action: <ToastAction altText="Try again">Try again</ToastAction>,
          });
        },
      },
    );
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
          <Controller
            control={control}
            name="redirect_from"
            render={({ field }) => (
              <Input
                id="redirect_from"
                placeholder="/old-path"
                className="w-[300px]"
                {...field}
              />
            )}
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
            <Controller
              control={control}
              name="redirect_to"
              render={({ field }) => (
                <Input
                  id="redirect_to"
                  placeholder="/articles/1234-new-path"
                  className="w-[300px]"
                  {...field}
                />
              )}
            />
            <LoadingButton
              type="submit"
              className="bg-[#3B82F6] text-white rounded-md px-4 text-sm font-medium whitespace-nowrap"
              loading={isPending}
            >
              Create Redirect
            </LoadingButton>
          </div>
          {errors.redirect_to && (
            <p className="text-sm text-red-500">{errors.redirect_to.message}</p>
          )}
        </div>
      </div>
    </form>
  );
}
