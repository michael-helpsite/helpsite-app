import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useCreateRole() {
  return useMutation({
    mutationFn: async (payload: any) => {
      const { data } = await api.post("/api/v2/roles/", payload);
      return data;
    },
  });
}
