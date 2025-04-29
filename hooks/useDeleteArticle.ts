import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useDeleteArticle(siteId: any) {
  return useMutation({
    mutationKey: ["deleteArticle", siteId],
    mutationFn: async (articleId: any) => {
      await api.delete(`/api/v2/sites/${siteId}/articles/${articleId}`);
      return articleId;
    },
  });
}
