"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoadingButton } from "@/components/loading-button";
import { useState } from "react";

const schema = z.object({
  title: z.string().min(1, "Company title is required"),
  subdomain: z
    .string()
    .min(3, "Subdomain must be at least 3 characters")
    .max(30),
});

interface DuplicateSiteDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: z.infer<typeof schema>) => Promise<void> | void;
  originalSubdomain: string;
}

export function DuplicateSiteDialog({
  open,
  onClose,
  onSubmit,
  originalSubdomain,
}: DuplicateSiteDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      subdomain: "",
    },
  });

  const handleFormSubmit = async (data: z.infer<typeof schema>) => {
    setIsSubmitting(true);
    try {
      await onSubmit(data);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-[#18181B] text-[18px] font-semibold leading-none">
            Duplicate current site?
          </DialogTitle>
        </DialogHeader>

        <p className="text-[#71717A] text-[14px] font-medium leading-[20px]">
          This will create an exact copy of your current site,{" "}
          <strong>{originalSubdomain}.helpsite.com</strong>. You will
          automatically be transferred into that duplicate site.
        </p>

        <form
          onSubmit={handleSubmit(handleFormSubmit)}
          className="space-y-5 mt-4"
        >
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <Label className="text-[#18181B] text-sm font-medium">
                Company Title
              </Label>
              <Controller
                name="title"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="Company Name"
                    className="mt-2"
                  />
                )}
              />
              {errors.title && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.title.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <Label className="text-[#18181B] text-sm font-medium">
              Choose a HelpSite URL
            </Label>
            <Controller
              name="subdomain"
              control={control}
              render={({ field }) => (
                <div className="flex rounded-md shadow-sm mt-2">
                  <span className="inline-flex items-center px-3 h-10 rounded-l-md border border-r-0 border-gray-300 text-gray-600 text-sm">
                    https://
                  </span>
                  <Input
                    {...field}
                    className="flex-1 h-10 block w-full border-y border-gray-300 border-x-0 rounded-none focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                  />
                  <span className="inline-flex items-center px-3 h-10 rounded-r-md border border-l-0 border-gray-300 text-gray-600 text-sm">
                    .helpsite.com
                  </span>
                </div>
              )}
            />
            {errors.subdomain && (
              <p className="text-red-500 text-xs mt-1">
                {errors.subdomain.message}
              </p>
            )}
            <p className="text-[#71717A] text-sm mt-1">
              This cannot be the same as the previous URL,{" "}
              <strong>{originalSubdomain}.helpsite.com</strong>
            </p>
          </div>

          <DialogFooter className="gap-2 pt-2">
            <Button variant="outline" type="button" onClick={onClose}>
              Cancel
            </Button>
            <LoadingButton
              type="submit"
              className="bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition-colors"
              loading={isSubmitting}
            >
              Duplicate Site
            </LoadingButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
