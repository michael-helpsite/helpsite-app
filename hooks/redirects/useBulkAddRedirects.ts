import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

interface CreateRedirectPayload {
  bulk_redirect_input: string;
}

export function useBulkAddRedirects(siteId: string) {
  return useMutation({
    mutationFn: async ({ ...payload }: CreateRedirectPayload) => {
      const { data } = await api.post(`/api/v2/sites/${siteId}/redirects/bulk`, {
        site: payload,
      });
      return data;
    },
  });
}
