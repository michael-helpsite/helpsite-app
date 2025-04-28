import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useDeleteCategory(siteId: any) {
  return useMutation({
    mutationFn: async (id: any) => {
      await api.delete(`/api/v2/sites/${siteId}/categories/${id}`);
    },
  });
}
