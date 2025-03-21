import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

export const useDisableTwoFactor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["disable-two-factor"],
    mutationFn: async () => {
      const { data } = await api.delete(`/api/v2/two_factors`);
      return data;
    },
    onSuccess: () => {
      // @ts-ignore
      queryClient.invalidateQueries(["two-factor"]); // Refresh 2FA data
    },
    onError: (error) => {
      console.error("Failed to disable 2FA:", error);
    },
  });
};
