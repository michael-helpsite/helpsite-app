import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

// Define category types
interface Category {
  id: number;
  title: string;
  parent_id: number | null;
  subcategories?: Omit<Category, "subcategories">[];
}

// Fetch categories for a given site
const fetchCategories = async (
  siteId: string | number,
): Promise<Category[]> => {
  const { data } = await api.get(`/api/v2/sites/${siteId}/site_categories`);
  return data;
};

// Hook to use categories
export function useSiteCategories(siteId: string | string[]) {
  return useQuery({
    queryKey: ["categories", siteId],
    // @ts-ignore
    queryFn: () => fetchCategories(siteId),
    staleTime: 10 * 60 * 1000, // Cache for 10 minutes
  });
}
