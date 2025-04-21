import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useDeleteAllRedirects(siteId: number | string | string[]) {
  return useMutation({
    mutationFn: async () => {
      return api.delete(`/api/v2/sites/${siteId}/redirects/bulk`);
    },
  });
}
