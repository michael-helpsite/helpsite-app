"use client";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useCreateStripeBillingPortal } from "@/hooks/accounts/useCreateStripeBillingPortal";
import { useToast } from "@/hooks/use-toast";
import { renderErrorList } from "@/lib/formatter";
import { ToastAction } from "@/components/ui/toast";
import { LoadingButton } from "@/components/loading-button";
import { useCreateAccountLog } from "@/hooks/account_logs/useCreateAccountLog";

interface ActiveSubscriptionAlertProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  accountId: string | number; // ✅ required for logging
  subscriptionId?: string | null; // optional, if you have it
}

export default function ActiveSubscriptionModal({
  open,
  onOpenChange,
  accountId,
  subscriptionId,
}: ActiveSubscriptionAlertProps) {
  const { toast } = useToast();

  const { mutate: manageBilling, isPending } = useCreateStripeBillingPortal();
  const { mutate: createLog } = useCreateAccountLog(accountId);

  const handleClose = () => {
    // Close immediately so UI feels snappy
    onOpenChange(false);

    // Fire-and-forget log (don’t block UI)
    createLog({
      event_type: "blocked_account_deletion",
      message:
        "Blocked account deletion due to active subscription (user closed dialog).",
      metadata: {
        subscription_id: subscriptionId || undefined,
        source: "ActiveSubscriptionModal",
        action: "close",
        attempted_at: new Date().toISOString(),
      },
    });
  };

  const onUpdatePaymentDetailsClick = () => {
    manageBilling(undefined, {
      onSuccess: (response) => {
        window.location.href = response.portal_session_url;
      },
      onError: (error) => {
        // @ts-ignore
        const { errors } = error?.response?.data || {};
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
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="rounded-lg">
        <AlertDialogHeader>
          <AlertDialogTitle>
            Cannot Delete Account – Active Subscription
          </AlertDialogTitle>
        </AlertDialogHeader>

        <AlertDialogDescription>
          You cannot delete this account because it has an active subscription.
          Please cancel your subscription before deleting your account or site.
        </AlertDialogDescription>

        <AlertDialogFooter>
          <Button onClick={handleClose} variant="outline">
            Close
          </Button>

          <LoadingButton
            className="bg-[#2563EB] text-white"
            onClick={onUpdatePaymentDetailsClick}
            loading={isPending}
          >
            Manage Subscription
          </LoadingButton>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
