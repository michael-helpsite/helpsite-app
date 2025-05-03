import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

const fetchCategories = async (siteId: any): Promise<any> => {
  const { data } = await api.get(`/api/v2/sites/${siteId}/categories`);
  return data.categories;
};

export function useCategories(siteId: any) {
  return useQuery({
    queryKey: ["categories", siteId],
    queryFn: () => fetchCategories(siteId),
  });
}
