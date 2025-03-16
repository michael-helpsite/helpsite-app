import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

// Fetch function
const fetchArticles = async (siteId: string) => {
  const { data } = await api.get(`/api/v2/sites/${siteId}/articles`);
  return data;
};

// Custom Hook
export function useArticles(siteId: string | string[]) {
  return useQuery({
    queryKey: ["articles", siteId], // Dynamic key for cache separation
    queryFn: () => fetchArticles(siteId),
  });
}
