"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function ResetLinkSentModal({
  open,
  onClose,
  email,
}: {
  open: boolean;
  onClose: () => void;
  email: string;
}) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold text-[#18181B]">
            Reset link sent!
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 text-sm text-[#18181B]">
          <p>
            If an account exists for this email address, you will receive an
            email from us shortly.
          </p>
          <ol className="list-decimal list-inside space-y-2">
            <li>
              Open the email sent to{" "}
              <span className="font-medium">{email}</span>
            </li>
            <li>Click the link in the email to reset your password.</li>
          </ol>
        </div>

        <DialogFooter className="mt-4">
          <Button
            onClick={onClose}
            className="w-full sm:w-auto bg-[#3B82F6] text-white hover:bg-blue-600 transition-colors"
          >
            Done
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
