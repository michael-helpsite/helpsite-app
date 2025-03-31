import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useCategories(siteId: string | string[]) {
  return useQuery({
    queryKey: ["categories", siteId], // Include siteId in the query key for caching purposes
    queryFn: async () => {
      const { data } = await api.get(`/api/v2/sites/${siteId}/categories`); // Use siteId in the API endpoint
      return data;
    },
  });
}
