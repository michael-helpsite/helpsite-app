import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

// List article versions
export function useArticleVersions(
  siteId: string | number,
  articleId: string | number,
) {
  return useQuery({
    queryKey: ["article_versions", siteId, articleId],
    queryFn: async () => {
      const { data } = await api.get(
        `/api/v2/sites/${siteId}/articles/${articleId}/article_versions`,
      );
      return data;
    },
  });
}
