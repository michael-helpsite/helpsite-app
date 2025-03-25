import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useNewRole() {
  return useQuery({
    queryKey: ["roles", "new"],
    queryFn: async () => {
      const { data } = await api.get("/api/v2/roles/new");
      return data;
    },
  });
}
