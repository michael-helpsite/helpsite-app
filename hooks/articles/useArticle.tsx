import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

const fetchArticle = async (siteId: number, articleId: number) => {
  const { data } = await api.get(
    `/api/v2/sites/${siteId}/articles/${articleId}`,
  );
  return data;
};

export function useArticle(
  siteId: string | string[],
  articleId: string | string[],
) {
  return useQuery({
    queryKey: ["article", siteId, articleId],
    // @ts-ignore
    queryFn: () => fetchArticle(siteId, articleId),
    staleTime: 24 * 60 * 60 * 1000, // Cache for 1 day
    enabled: !!siteId && !!articleId, // Only run query if both exist
  });
}
