import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useUpdateCategory(siteId: any) {
  return useMutation({
    mutationFn: async ({ id, ...payload }: any) => {
      const { data } = await api.patch(
        `/api/v2/sites/${siteId}/categories/${id}`,
        payload,
      );
      return data;
    },
  });
}
