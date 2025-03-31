import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useCreateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: any) => {
      const { data } = await api.post("/api/v2/categories", payload);
      return data;
    },
    onSuccess: () => {
      // @ts-ignore
      queryClient.invalidateQueries(["categories"]);
    },
  });
}
