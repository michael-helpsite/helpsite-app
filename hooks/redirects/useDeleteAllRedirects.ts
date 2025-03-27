import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useDeleteAllRedirects(siteId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      await api.delete(`/api/v2/sites/${siteId}/redirects/delete_all`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["site", siteId, "redirects"]);
    },
  });
}
