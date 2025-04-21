import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export const useDisableTwoFactor = () => {
  return useMutation({
    mutationKey: ["disable-two-factor"],
    mutationFn: async () => {
      const { data } = await api.delete(`/api/v2/two_factors`);
      return data;
    },
  });
};
