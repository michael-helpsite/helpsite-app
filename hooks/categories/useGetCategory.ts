import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useGetCategory(categoryId: number) {
  return useQuery({
    queryKey: ["category", categoryId],
    queryFn: async () => {
      const { data } = await api.get(`/api/v2/categories/${categoryId}/edit`);
      return data;
    },
  });
}
