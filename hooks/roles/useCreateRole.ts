import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useCreateRole(p0: () => void) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: any) => {
      const { data } = await api.post("/api/v2/roles/", payload);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["roles"]);
    },
  });
}
