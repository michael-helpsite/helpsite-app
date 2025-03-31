import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useDeleteRedirect(siteId: number) {
  useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/api/v2/sites/${siteId}/redirects/${id}`);
    },
  });
}
