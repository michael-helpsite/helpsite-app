"use client";

import { useState } from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDeleteUser } from "@/hooks/users/useDeleteUser";
import { Loader2 } from "lucide-react"; // Loading icon

// ✅ Fix: Use refine instead of z.literal to prevent TypeScript errors
const deleteSchema = z.object({
  confirmText: z.string().refine((val) => val === "delete", {
    message: "You must type 'delete' to confirm",
  }),
});

// Define TypeScript types
type DeleteForm = z.infer<typeof deleteSchema>;

export default function DeleteAccountModal() {
  const [isOpen, setIsOpen] = useState(false);
  const { mutate: deleteUser, isLoading } = useDeleteUser();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<DeleteForm>({
    resolver: zodResolver(deleteSchema),
    defaultValues: { confirmText: "" },
    mode: "onChange", // ✅ Real-time validation
  });

  const onDelete = (data: DeleteForm) => {
    deleteUser(undefined, {
      onSuccess: () => setIsOpen(false),
      onError: (error) => {
        console.error("Failed to delete account:", error);
      },
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      {/* Trigger Button */}
      <DialogTrigger asChild>
        <Button variant="destructive" className="bg-[#DC2626] text-white mt-4">
          Delete my account
        </Button>
      </DialogTrigger>

      {/* Modal Content */}
      <DialogContent className="max-w-lg rounded-lg">
        <DialogHeader>
          <DialogTitle className="text-[#18181B] text-lg font-medium leading-none text-center">
            Delete Account
          </DialogTitle>
        </DialogHeader>

        {/* Body */}
        <p className="text-[#18181B] text-sm leading-[20px]">
          We’re sorry to see you go. Once you delete your account, all of your
          content will be permanently deleted.
        </p>
        <p className="text-[#71717A] text-sm leading-[20px]">
          Deleting your HelpSite account will not delete any payment account you
          have connected. If you’re unsure about that, we suggest you submit a
          request at{" "}
          <a href="mailto:help@helpsite.com" className="text-blue-500">
            help@helpsite.com
          </a>{" "}
          instead.
        </p>

        {/* Confirmation Form */}
        <form onSubmit={handleSubmit(onDelete)} className="space-y-4">
          <label className="text-[#18181B] text-sm font-medium leading-none block">
            To confirm deletion, type ‘delete’ below
          </label>
          <Input
            {...register("confirmText")}
            className="rounded-md bg-white border border-[#E4E4E7] text-[#18181B]"
            placeholder="Type 'delete' here"
          />
          {errors.confirmText && (
            <p className="text-red-500 text-xs">{errors.confirmText.message}</p>
          )}

          {/* Buttons */}
          <DialogFooter className="flex justify-between mt-4">
            <Button
              variant="outline"
              className="bg-[#F4F4F5] text-[#18181B] border border-[#E4E4E7] rounded-md"
              onClick={() => setIsOpen(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="destructive"
              disabled={!isValid || isLoading}
              className="bg-[#DC2626] text-white rounded-md flex items-center gap-2"
            >
              {isLoading && <Loader2 className="animate-spin w-5 h-5" />}
              Delete Account
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
