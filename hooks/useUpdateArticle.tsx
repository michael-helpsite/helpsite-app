import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

interface ArticleData {
  title: string;
  content: string;
  status: "draft" | "published";
  visibility: "standard" | "internal";
  category: string;
  keywords?: string;
}

export function useUpdateArticle(
    siteId: string | string[] | undefined,
    articleId: string | string[] | undefined,
) {
  return useMutation({
    mutationKey: ["updateArticle", articleId],
    mutationFn: async (data: ArticleData) => {
      const response = await api.put(
        `/api/v2/sites/${siteId}/articles/${articleId}`,
        data,
      );
      return response.data;
    },
  });
}
