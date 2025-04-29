import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export const useUpdateCategoryOrder = (siteId: any) => {
  return useMutation({
    mutationFn: async ({ categoryId, row_order_position }: any) => {
      const response = await api.patch(
        `/api/v2/sites/${siteId}/categories/${categoryId}`,
        {
          category: {
            row_order_position,
          },
        },
      );
      return response.data;
    },
  });
};
