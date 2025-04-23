import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export const useCreateStripeBillingPortal = () => {
  return useMutation({
    mutationFn: async (): Promise<any> => {
      const response = await api.post<any>(
        "/api/v2/accounts/create_stripe_billing_portal",
        {},
      );
      return response.data;
    },
  });
};
