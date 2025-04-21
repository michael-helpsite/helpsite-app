import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useDeleteApiKey(siteId: number | string[] | string) {
  return useMutation({
    mutationFn: async (id: number) => {
      return api.delete(`/api/v2/sites/${siteId}/api_keys/${id}`);
    },
  });
}
