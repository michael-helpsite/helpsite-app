import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useDeleteRedirect(siteId: number | string[] | string) {
  return useMutation({
    mutationFn: async (id: number) => {
      return api.delete(`/api/v2/sites/${siteId}/redirects/${id}`);
    },
  });
}
