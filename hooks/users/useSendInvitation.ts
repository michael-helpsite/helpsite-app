import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export const useSendInvitation = () => {
  return useMutation({
    mutationFn: async (payload: any): Promise<any> => {
      const response = await api.post("/api/invitations", payload);
      return response.data;
    },
  });
};
