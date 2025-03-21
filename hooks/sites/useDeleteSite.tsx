import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

export const useDeleteSite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["deleteSite"],
    mutationFn: async (siteId: string) => {
      await api.delete(`/api/v2/sites/${siteId}`);
    },
    onSuccess: () => {
      // @ts-ignore
      queryClient.invalidateQueries(["sites"]); // Refresh site list
    },
    onError: (error) => {
      console.error("Failed to delete site:", error);
    },
  });
};
