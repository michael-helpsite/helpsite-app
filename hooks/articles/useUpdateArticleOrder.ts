import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export const useUpdateArticleOrder = (siteId: any) => {
  return useMutation({
    mutationFn: async ({ articleId, row_order_position }: any) => {
      const response = await api.patch(
        `/api/v2/sites/${siteId}/articles/${articleId}`,
        {
          article: {
            row_order_position,
          },
        },
      );
      return response.data;
    },
  });
};
