import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

const fetchSites = async () => {
  const { data } = await api.get(`/api/v2/sites`);
  return data;
};

export const useSites = () =>
  useQuery({
    queryKey: ["sites"],
    queryFn: fetchSites,
    staleTime: 86_400_000, // Cache for 1 day
  });
