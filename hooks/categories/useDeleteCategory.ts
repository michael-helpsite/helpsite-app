import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useDeleteCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/api/v2/categories/${id}`);
    },
    onSuccess: () => {
      // @ts-ignore
      queryClient.invalidateQueries(["categories"]);
    },
  });
}
