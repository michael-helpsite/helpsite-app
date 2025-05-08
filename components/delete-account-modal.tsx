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
import { Loader2 } from "lucide-react";
import { renderErrorList } from "@/lib/formatter";
import { ToastAction } from "@/components/ui/toast";
import { useToast } from "@/hooks/use-toast";
import { LoadingButton } from "@/components/loading-button";
import { useRouter } from "next/navigation";

const deleteSchema = z.object({
  confirmText: z.string().refine((val) => val === "delete", {
    message: "You must type 'delete' to confirm",
  }),
});

type DeleteForm = z.infer<typeof deleteSchema>;

export default function DeleteAccountModal() {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const { mutate: deleteUser, isPending } = useDeleteUser();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<DeleteForm>({
    resolver: zodResolver(deleteSchema),
    // @ts-ignore
    defaultValues: { confirmText: "" },
    mode: "onChange", // ✅ Real-time validation
  });

  const onDelete = () => {
    deleteUser(undefined, {
      onSuccess: () => {
        toast({
          title: "Account Deleted",
          description: "Account was successfully deleted.",
        });
        setIsOpen(false);
        router.push(`/`);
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
          <DialogTitle className="text-[#18181B] text-lg font-medium leading-none text-center mb-4">
            Delete Account
          </DialogTitle>
        </DialogHeader>

        {/* Body */}
        <p className="text-[#18181B] text-sm leading-[20px] mb-2">
          We’re sorry to see you go. Once you delete your account, all of your
          content will be permanently deleted.
        </p>
        <p className="text-[#18181B] text-sm leading-[20px] mb-2">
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
          />
          {errors.confirmText && (
            <p className="text-red-500 text-xs">{errors.confirmText.message}</p>
          )}

          <DialogFooter className="flex justify-between pt-4">
            <Button
              variant="outline"
              className="bg-[#F4F4F5] text-[#18181B] border border-[#E4E4E7] rounded-md"
              onClick={() => setIsOpen(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <LoadingButton
              type="submit"
              variant="destructive"
              disabled={!isValid}
              loading={isPending}
              className="bg-[#DC2626] text-white rounded-md flex items-center gap-2"
            >
              {isPending && <Loader2 className="animate-spin w-5 h-5" />}
              Delete Account
            </LoadingButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
