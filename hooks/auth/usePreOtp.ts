import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export const usePreOtp = () => {
  return useMutation<any, Error, any>({
    mutationFn: async (payload) => {
      const response = await api.post("/api/pre_otp", payload);
      return response.data;
    },
  });
};
