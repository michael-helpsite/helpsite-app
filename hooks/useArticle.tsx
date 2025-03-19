import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

const fetchArticle = async (siteId: number, articleId: number) => {
  const { data } = await api.get(
    `/api/v2/sites/${siteId}/articles/${articleId}`,
  );
  return data;
};

export function useArticle(siteId: number, articleId: number) {
  return useQuery({
    queryKey: ["article", siteId, articleId],
    queryFn: () => fetchArticle(siteId, articleId),
    staleTime: 24 * 60 * 60 * 1000, // Cache for 1 day
    enabled: !!siteId && !!articleId, // Only run query if both exist
  });
}
