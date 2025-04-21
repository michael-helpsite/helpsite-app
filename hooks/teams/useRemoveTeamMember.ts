import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export const useRemoveTeamMember = () => {
  return useMutation({
    mutationFn: async (userId: number) => {
      await api.delete(`/api/v2/team/${userId}`);
    },
  });
};
