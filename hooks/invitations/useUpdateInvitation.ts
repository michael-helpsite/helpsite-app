import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export const useUpdateInvitation = () => {
  return useMutation({
    mutationFn: async (payload: any): Promise<any> => {
      const response = await api.put("/api/invitation", { user: payload });
      return response.data;
    },
  });
};
