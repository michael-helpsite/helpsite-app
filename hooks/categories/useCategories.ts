import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useCategories(siteId: string | string[]) {
  return useQuery({
    queryKey: ["categories", siteId],
    queryFn: async () => {
      const { data } = await api.get(`/api/v2/sites/${siteId}/categories`);
      return data;
    },
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
  });
}
