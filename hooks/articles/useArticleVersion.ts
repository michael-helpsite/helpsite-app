import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useArticleVersion(
  siteId: string | number,
  articleId: string | number,
  versionId: string | number,
) {
  return useQuery({
    queryKey: ["article_version", siteId, articleId, versionId],
    queryFn: async () => {
      const { data } = await api.get(
        `/api/v2/sites/${siteId}/articles/${articleId}/article_versions/${versionId}`,
      );
      return data;
    },
  });
}
