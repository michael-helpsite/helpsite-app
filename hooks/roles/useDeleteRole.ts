import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useDeleteRole() {
  return useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/api/v2/roles/${id}`);
    },
  });
}
