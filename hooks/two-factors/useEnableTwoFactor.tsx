import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

interface EnableTwoFactorParams {
  otp_attempt: string;
}

export const useEnableTwoFactor = () => {
  return useMutation({
    mutationKey: ["enable-two-factor"],
    mutationFn: async ({ otp_attempt }: EnableTwoFactorParams) => {
      const { data } = await api.post(`/api/v2/two_factors`, {
        user: { otp_attempt },
      });
      return data;
    },
  });
};
