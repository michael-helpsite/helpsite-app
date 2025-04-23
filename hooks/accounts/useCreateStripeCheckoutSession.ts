import { useMutation } from "@tanstack/react-query";
import axios from "axios";

type CreateSessionPayload = {
  accountId: string;
  planId: string;
};

type CreateSessionResponse = {
  checkoutUrl: string;
  sessionId: string;
};

export const useCreateStripeCheckoutSession = () => {
  return useMutation({
    mutationFn: async (
      payload: CreateSessionPayload,
    ): Promise<CreateSessionResponse> => {
      const response = await axios.post<CreateSessionResponse>(
        "/api/v2/accounts/create_stripe_checkout_session",
        payload,
        { headers: { "Content-Type": "application/json" } },
      );
      return response.data;
    },
  });
};
