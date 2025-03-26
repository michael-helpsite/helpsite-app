import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data } = await api.get("/api/v2/categories");
      return data;
    },
  });
}
