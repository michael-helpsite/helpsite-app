import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

const fetchArticle = async (siteId: any, articleId: any) => {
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
    queryFn: () => fetchArticle(siteId, articleId),
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });
}
