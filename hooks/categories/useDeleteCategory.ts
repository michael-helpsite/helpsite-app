import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useDeleteCategory() {
  return useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/api/v2/categories/${id}`);
    },
  });
}
