import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

interface DeleteArticleParams {
  siteId: string | string[];
  articleId: number;
}

export function useDeleteArticle(siteId: string | string[] | undefined | number) {
  return useMutation({
    mutationKey: ["deleteArticle", siteId],
    mutationFn: async ({ articleId }: DeleteArticleParams) => {
      await api.delete(`/api/v2/sites/${siteId}/articles/${articleId}`);
      return articleId;
    },
  });
}
