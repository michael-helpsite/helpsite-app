import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

const fetchEditorCredentials = async (siteId: string | string[]) => {
  const { data } = await api.get(`/api/v2/sites/${siteId}/get_editor_keys`);
  return data;
};

export function useEditorCredentials(siteId: string | string[]) {
  return useQuery({
    queryKey: ["editor-credentials", siteId],
    queryFn: () => fetchEditorCredentials(siteId),
    staleTime: 5 * 60 * 1000, // Cache credentials for 5 minutes
  });
}
