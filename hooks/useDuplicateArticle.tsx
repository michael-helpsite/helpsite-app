import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useDuplicateArticle(siteId: string | string[] | undefined) {
  return useMutation({
    mutationKey: ["duplicateArticle", siteId],
    mutationFn: async (articleId: any) => {
      const response = await api.post(
        `/api/v2/sites/${siteId}/articles/${articleId}/duplicate`,
        {},
      );
      return response.data;
    },
  });
}
