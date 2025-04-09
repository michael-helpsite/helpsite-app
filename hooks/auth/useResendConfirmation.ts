import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

type ResendConfirmationPayload = {
  email: string;
};

const resendConfirmation = async (payload: ResendConfirmationPayload) => {
  const res = await api.post("/api/resend_confirmation", {
    user: payload,
  });
  return res.data;
};

export function useResendConfirmation() {
  return useMutation({ mutationFn: resendConfirmation });
}
