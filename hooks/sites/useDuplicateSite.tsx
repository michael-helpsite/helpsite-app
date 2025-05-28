import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useDuplicateSite() {
  return useMutation({
    mutationKey: ["duplicateSite"],
    mutationFn: async ({ siteId, payload }: any) => {
      console.log(siteId, payload)
      const response = await api.post(`/api/v2/sites/${siteId}/duplicate`, {
        site: payload,
      });
      return response.data;
    },
  });
}
