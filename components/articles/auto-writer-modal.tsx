"use client";

import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateAiDraft } from "@/hooks/useCreateAiDraft"; // API Hook
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { FlaskConical } from "lucide-react";
import { LoadingButton } from "@/components/loading-button";
import { renderErrorList } from "@/lib/formatter";
import { ToastAction } from "@/components/ui/toast";
import React from "react";
import { useToast } from "@/hooks/use-toast";

const autoWriterSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters long"),
  outline: z.string().min(10, "Outline must be at least 10 characters"),
});

interface AutoWriterModalProps {
  siteId: number | string | string[] | undefined;
  isOpen?: boolean;
  setDraftContent?: (content: string) => void;
  onClose: () => void;
}

export default function AutoWriterModal({
  siteId,
  isOpen,
  setDraftContent,
  onClose,
}: AutoWriterModalProps) {
  const { toast } = useToast();
  const { mutate, isPending, error } = useCreateAiDraft();

  // 🔹 Initialize Form with react-hook-form & Zod
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(autoWriterSchema),
    defaultValues: {
      title: "",
      outline: "",
    },
  });

  // 🔹 Handle Form Submission
  const onSubmit = (data: z.infer<typeof autoWriterSchema>) => {
    mutate(
      {
        // @ts-ignore
        site_id: siteId,
        ...data,
      },
      {
        onSuccess: (result) => {
          // @ts-ignore
          onClose();
          reset();

          if (result?.html) {
            // @ts-ignore
            setDraftContent(result.html);
          } else {
            toast({
              title: "Something went wrong",
              description: "Error generating article.",
              variant: "destructive",
              action: <ToastAction altText="Try again">Try again</ToastAction>,
            });
          }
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
      },
    );
  };

  // @ts-ignore
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="w-full max-w-sm sm:max-w-lg rounded-lg overflow-y-auto max-h-[90vh] px-4 sm:px-6 py-6">
        <DialogHeader>
          <DialogTitle className="text-[#18181B] text-lg font-semibold leading-none">
            Auto-Writer
          </DialogTitle>
        </DialogHeader>

        {/* Subtitle */}
        <p className="text-[#71717A] text-sm leading-[20px] mb-4">
          Use AI to write a first draft of your article
        </p>

        {/* Title Input */}
        <div className="mb-4">
          <label className="text-[#18181B] text-sm font-medium leading-none block">
            Title
          </label>
          <Controller
            name="title"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                className="mt-2 rounded-md bg-white border border-[#E4E4E7]"
                placeholder="Enter your article title"
              />
            )}
          />
          {errors.title && (
            <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>
          )}
        </div>

        {/* Notes Textarea */}
        <div className="mb-4">
          <label className="text-[#18181B] text-sm font-medium leading-none block">
            Make a quick list of any key points or rough notes
          </label>
          <Controller
            name="outline"
            control={control}
            render={({ field }) => (
              <Textarea
                {...field}
                rows={3}
                className="mt-2 rounded-md bg-white border border-[#E4E4E7]"
                placeholder={
                  "Key point one\nAnother important point\nOne last point"
                }
              />
            )}
          />
          {errors.outline && (
            <p className="text-red-500 text-xs mt-1">{errors.outline.message}</p>
          )}
        </div>

        {/* Experimental Notice */}
        <div className="flex items-start gap-2 text-[#71717A] text-xs italic leading-snug mt-4 mb-2">
          <FlaskConical className="w-4 h-4 mt-[2px]" />
          <span>
        This feature is experimental and may be removed at any time. Let us
        know how you like it!
      </span>
        </div>

        {/* API Error Message */}
        {error && (
          <p className="text-red-500 text-xs mt-2">
            Error: {error.message || "Something went wrong"}
          </p>
        )}

        {/* Footer */}
        <DialogFooter className="flex flex-col sm:flex-row justify-between gap-2 sm:gap-4 mt-6">
          <Button
            variant="outline"
            className="bg-[#F4F4F5] rounded-md h-10 px-4 text-[#18181B] border border-[#E4E4E7] w-full sm:w-auto"
            onClick={() => onClose()}
          >
            Cancel
          </Button>
          <LoadingButton
            className="bg-[#3B82F6] text-white rounded-md h-10 px-4 w-full sm:w-auto"
            onClick={handleSubmit(onSubmit)}
            loading={isPending}
          >
            Generate Article
          </LoadingButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
