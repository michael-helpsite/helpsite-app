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
import { FlaskConical, Loader2 } from "lucide-react";

// 🔹 Define Validation Schema
const autoWriterSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters long"),
  outline: z.string().min(10, "Outline must be at least 10 characters"),
});

interface AutoWriterModalProps {
  siteId: number | string;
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
  // @ts-ignore
  const { mutate, isLoading, error } = useCreateAiDraft();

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
          onClose(); // ✅ Close Modal
          reset(); // ✅ Reset Form

          if (result?.html) {
            // @ts-ignore
            setDraftContent(result.html); // ✅ Ensure AI-generated content is set
          } else {
            console.warn("No AI-generated content returned.");
          }
        },
        onError: (err) => {
          console.error("AI Draft Creation Failed:", err);
        },
      },
    );
  };

  // @ts-ignore
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-lg rounded-lg">
        <DialogHeader>
          <DialogTitle className="text-[#18181B] text-lg font-semibold leading-none">
            Auto-Writer
          </DialogTitle>
        </DialogHeader>

        {/* Subtitle */}
        <p className="text-[#71717A] text-sm leading-[20px] mb-3">
          Use AI to write a first draft of your article
        </p>

        {/* Title Input */}
        <div>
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
            <p className="text-red-500 text-xs">{errors.title.message}</p>
          )}
        </div>

        {/* Notes Textarea */}
        <div>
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
            <p className="text-red-500 text-xs">{errors.outline.message}</p>
          )}
        </div>

        {/* Experimental Notice */}
        <div className="flex items-center gap-2 text-[#71717A] text-xs italic leading-none mt-5 mb-2">
          <FlaskConical className="w-4 h-4" />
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
        <DialogFooter className="flex justify-between mt-4">
          <Button
            variant="outline"
            className="bg-[#F4F4F5] rounded-md h-10 px-4 text-[#18181B] border border-[#E4E4E7]"
            onClick={() => onClose()}
          >
            Cancel
          </Button>
          <Button
            className="bg-[#3B82F6] text-white rounded-md h-10 px-4"
            onClick={handleSubmit(onSubmit)}
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="animate-spin h-4 w-4" />
            ) : (
              "Generate Article"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
