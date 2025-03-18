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

export function useSaveArticle(siteId: string | string[] | undefined) {
  return useMutation({
    mutationKey: ["saveArticle", siteId],
    mutationFn: async (data: ArticleData) => {
      const response = await api.post(
        `/api/v2/sites/${siteId}/articles`,
        data,
      );
      return response.data;
    },
  });
}
