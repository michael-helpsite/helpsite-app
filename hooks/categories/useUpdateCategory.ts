import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useUpdateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...payload }: any) => {
      const { data } = await api.patch(`/api/v2/categories/${id}`, payload);
      return data;
    },
    onSuccess: () => {
      // @ts-ignore
      queryClient.invalidateQueries(["categories"]);
    },
  });
}
