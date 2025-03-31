import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export interface Redirect {
  id: number;
  from_path: string;
  to_path: string;
}

export function useRedirects(siteId: string | string[]) {
  return useQuery({
    queryKey: ["site", siteId, "redirects"],
    queryFn: async (): Promise<Redirect[]> => {
      const { data } = await api.get(`/api/v2/sites/${siteId}/redirects`);
      return data;
    },
  });
}
