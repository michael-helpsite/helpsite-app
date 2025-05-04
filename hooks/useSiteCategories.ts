import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

interface Category {
  id: number;
  title: string;
  parent_id: number | null;
  subcategories?: Omit<Category, "subcategories">[];
}

const fetchCategories = async (
  siteId: any,
): Promise<Category[]> => {
  const { data } = await api.get(`/api/v2/sites/${siteId}/site_categories`);
  return data;
};

// Hook to use categories
export function useSiteCategories(siteId: any) {
  return useQuery({
    queryKey: ["site_categories", siteId],
    queryFn: () => fetchCategories(siteId)
  });
}
