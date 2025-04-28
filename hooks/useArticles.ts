import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const fetchArticles = async (
  siteId: string | string[],
  filters: Record<string, any>,
) => {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.append(key, value.toString());
  });

  const { data } = await api.get(
    `/api/v2/sites/${siteId}/articles?${params.toString()}`,
  );
  return data;
};

interface UseArticlesOptions {
  sort?: string;
  status?: string;
  visibility?: string;
  category_id?: string;
}

export function useArticles(
  siteId: string | string[],
  filters: UseArticlesOptions = {},
) {
  return useQuery({
    queryKey: ["articles", siteId, filters],
    queryFn: () => fetchArticles(siteId, filters),
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
    keepPreviousData: false,
  });
}
