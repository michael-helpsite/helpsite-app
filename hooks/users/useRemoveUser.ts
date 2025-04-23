import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export const useRemoveUser = () => {
  return useMutation({
    mutationFn: async (userId: number): Promise<any> => {
      const response = await api.delete(`/api/v2/accounts/users/${userId}`);
      return response.data;
    },
  });
};
