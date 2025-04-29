"use client";

import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useBulkAddRedirects } from "@/hooks/redirects/useBulkAddRedirects";
import { LoadingButton } from "@/components/loading-button";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { ToastAction } from "@/components/ui/toast";
import { renderErrorList } from "@/lib/formatter";

const schema = z.object({
  bulk_redirect_input: z.string().min(1, "Please paste your spreadsheet data."),
});

type BulkRedirectFormValues = z.infer<typeof schema>;

interface RedirectFormProps {
  siteId: any;
}

export default function BulkRedirectForm({ siteId }: RedirectFormProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { mutate: bulkRedirect, isPending } = useBulkAddRedirects(siteId);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<BulkRedirectFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      bulk_redirect_input: "",
    },
  });

  const onSubmit = (values: BulkRedirectFormValues) => {
    bulkRedirect(
      { bulk_redirect_input: values.bulk_redirect_input },
      {
        onSuccess: () => {
          toast({
            title: "Bulk add processed",
            description: "Bulk add was successfully processed.",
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
      className="space-y-4 max-w-2xl mt-6"
    >
      <div className="space-y-1">
        <Label
          htmlFor="bulk_redirect_input"
          className="text-sm font-medium text-[#18181B] leading-none"
        >
          Paste from spreadsheet
        </Label>
        <p className="text-sm text-[#71717A]">
          Create a spreadsheet with two columns. The first column should be the
          paths (starting with a <code>/</code>) that you want to redirect from.
          The second column should be the paths or URLs to redirect to. Do not
          include any header row. Copy the entire spreadsheet and then paste it
          below.
        </p>
        <Controller
          control={control}
          name="bulk_redirect_input"
          render={({ field }) => (
            <Textarea
              id="bulk_redirect_input"
              placeholder="/old-path	/articles/1234-new-path"
              rows={8}
              {...field}
            />
          )}
        />
        {errors.bulk_redirect_input && (
          <p className="text-sm text-red-500">
            {errors.bulk_redirect_input.message}
          </p>
        )}
      </div>

      <LoadingButton
        type="submit"
        className="bg-[#3B82F6] text-white rounded-md w-fit"
        loading={isPending}
      >
        Bulk Add
      </LoadingButton>
    </form>
  );
}
