import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

const fetchEditorCredentials = async (siteId: any) => {
  const { data } = await api.get(`/api/v2/sites/${siteId}/editor_keys`);
  return data;
};

export function useEditorCredentials(siteId: unknown, enabled: boolean) {
  return useQuery({
    queryKey: ["editor-credentials", siteId],
    queryFn: () => fetchEditorCredentials(siteId),
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
    enabled: enabled,
  });
}
