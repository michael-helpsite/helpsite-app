import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

const fetchCategories = async (siteId: any): Promise<any> => {
  const { data } = await api.get(`/api/v2/sites/${siteId}/ordered_categories`);
  return data;
};

export function useCategories(siteId: any) {
  return useQuery({
    queryKey: ["ordered_categories", siteId],
    queryFn: () => fetchCategories(siteId),
  });
}
