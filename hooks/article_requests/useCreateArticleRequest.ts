import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export const useCreateArticleRequest = (siteId: string | number) => {
  return useMutation({
    mutationKey: ["createArticleRequest", siteId],
    mutationFn: async (articleRequestData: any) => {
      const { data } = await api.post(
        `/api/v2/sites/${siteId}/article_requests`,
        articleRequestData,
      );
      return data;
    },
  });
};
