import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useCreateApiKey(siteId: string | string[]) {
  return useMutation({
    mutationFn: async () => {
      const { data } = await api.post(`/api/v2/sites/${siteId}/api_keys`, {});
      return data; // Ensure you're returning the data from the API response
    },
  });
}
