import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useGetTemplate(siteId: string | string[], templateId: string) {
  return useQuery({
    queryKey: ["site", siteId, "templates"],
    queryFn: async () => {
      const { data } = await api.get(
        `/api/v2/sites/${siteId}/templates/${templateId}`,
      );
      return data;
    },
  });
}
