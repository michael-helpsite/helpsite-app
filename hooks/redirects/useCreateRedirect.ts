import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

interface CreateRedirectPayload {
  from: string;
  to: string;
}

export function useCreateRedirect(siteId: string) {
  return useMutation({
    mutationFn: async ({ ...payload }: CreateRedirectPayload) => {
      const { data } = await api.post(`/api/v2/sites/${siteId}/redirects`, {
        redirect: payload,
      });
      return data;
    },
  });
}
