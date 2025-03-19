import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

const fetchEditorCredentials = async (siteId) => {
  const { data } = await api.get(`/api/v2/sites/${siteId}/get_editor_keys`);
  return data;
};

export function useEditorCredentials(siteId, enabled: boolean) {
  return useQuery({
    queryKey: ["editor-credentials", siteId],
    queryFn: () => fetchEditorCredentials(siteId),
    staleTime: 86_400_000, // Cache for 1 day
    enabled: enabled,
  });
}
