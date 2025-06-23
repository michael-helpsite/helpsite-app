import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export const useNotifications = (siteId: string | number) => {
  return useQuery({
    queryKey: ["site", siteId, "notifications"],
    queryFn: async () => {
      const { data } = await api.get(`/api/v2/sites/${siteId}/notifications`);
      return data;
    },
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
  });
};
