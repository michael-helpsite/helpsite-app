import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export const useCreateStripeCheckoutSession = () => {
  return useMutation({
    mutationFn: async (payload: any): Promise<any> => {
      const response = await api.post<any>(
        "/api/v2/accounts/create_stripe_checkout_session",
        payload,
      );
      return response.data;
    },
  });
};
