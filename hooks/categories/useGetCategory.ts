import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useGetCategory(siteId: any, categoryId: any) {
  return useQuery({
    queryKey: ["category", categoryId],
    queryFn: async () => {
      const { data } = await api.get(
        `/api/v2/sites/${siteId}/categories/${categoryId}/edit`,
      );
      return data;
    },
    enabled: Boolean(siteId && categoryId), // ⬅️ only run if both IDs are provided
  });
}
