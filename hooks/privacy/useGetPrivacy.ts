import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useGetPrivacy(siteId: number) {
  return useQuery({
    queryKey: ["site", siteId, "privacy"],
    queryFn: async () => {
      const { data } = await api.get(`/api/v2/sites/${siteId}/privacy`);
      return data;
    },
  });
}
