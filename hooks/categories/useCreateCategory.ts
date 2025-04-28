import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useCreateCategory(siteId: any) {
  return useMutation({
    mutationKey: ["createCategory"],
    mutationFn: async (payload: any) => {
      const { data } = await api.post(
        `/api/v2/sites/${siteId}/categories`,
        payload,
      );
      return data;
    },
  });
}
