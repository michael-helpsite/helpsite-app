import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

interface BulkAddPayload {
  siteId: number;
  redirects: { from_path: string; to_path: string }[];
}

export function useBulkAddRedirects() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ siteId, redirects }: BulkAddPayload) => {
      const { data } = await api.post(
        `/api/v2/sites/${siteId}/redirects/bulk`,
        { redirects },
      );
      return data;
    },
    onSuccess: (_, { siteId }) => {
      // @ts-ignore
      queryClient.invalidateQueries(["site", siteId, "redirects"]);
    },
  });
}
