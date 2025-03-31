import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

export const useRemoveTeamMember = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (userId: number) => {
      await api.delete(`/api/v2/team/${userId}`);
    },
    onSuccess: () => {
      // @ts-ignore
      queryClient.invalidateQueries(["team-members"]);
    },
    onError: (error) => {
      console.error("Failed to remove user", error);
    },
  });
};
