import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useGetTemplate(siteId: string | string[], templateId: string) {
  return useQuery({
    queryKey: ["site", siteId, templateId],
    queryFn: async () => {
      const { data } = await api.get(
        `/api/v2/sites/${siteId}/templates/${templateId}`,
      );
      return data;
    },
    refetchOnMount: true,
    refetchOnWindowFocus: true, // optional, if you want it to refresh when window regains focus
    staleTime: 0, // force fresh data
  });
}
