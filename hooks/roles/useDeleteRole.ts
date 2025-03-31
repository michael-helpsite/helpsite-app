import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useDeleteRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/api/v2/roles/${id}`);
    },
    onSuccess: () => {
      // @ts-ignore
      queryClient.invalidateQueries(["roles"]);
    },
  });
}
