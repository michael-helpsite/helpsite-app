import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export interface ApiKey {
  id: number;
  token_mask: string;
  created_by: string;
}

export function useApiKeys(siteId: string | string[]) {
  return useQuery({
    queryKey: ["site", siteId, "redirects"],
    queryFn: async (): Promise<ApiKey[]> => {
      const { data } = await api.get(`/api/v2/sites/${siteId}/api_keys`);
      return data;
    },
  });
}
