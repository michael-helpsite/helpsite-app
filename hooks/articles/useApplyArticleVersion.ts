import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useApplyArticleVersion(
  siteId: string | number,
  articleId: string | number,
) {
  return useMutation({
    mutationFn: async (versionId: string | number) => {
      const { data } = await api.post(
        `/api/v2/sites/${siteId}/articles/${articleId}/article_versions/${versionId}/apply`,
      );
      return data;
    },
  });
}
