import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const API_BASE_URL = "http://helpsite.test:3002/api/v2/sites";

const fetchArticles = async (siteId: string, filters: Record<string, any>) => {
  // Construct query parameters dynamically
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.append(key, value.toString());
  });

  const url = `${API_BASE_URL}/${siteId}/articles?${params.toString()}`;

  const { data } = await axios.get(url);
  return data;
};

interface UseArticlesOptions {
  sort?: string;
  status?: string;
  visibility?: string;
  category_id?: string;
}

export function useArticles(siteId: string, filters: UseArticlesOptions = {}) {
  return useQuery({
    queryKey: ["articles", siteId, filters],
    queryFn: () => fetchArticles(siteId, filters),
    staleTime: 5 * 60 * 1000, // Cache articles for 5 minutes
  });
}
