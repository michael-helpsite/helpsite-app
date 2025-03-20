import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

const fetchSite = async (siteId: string) => {
  const { data } = await api.get(`/api/v2/sites/${siteId}`);
  return data;
};

export const useSite = (siteId: string) =>
  useQuery({
    queryKey: ["site", siteId],
    queryFn: () => fetchSite(siteId),
    enabled: Boolean(siteId), // Only fetch when siteId exists
  });
