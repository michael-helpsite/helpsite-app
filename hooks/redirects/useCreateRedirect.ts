import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

interface CreateRedirectPayload {
  siteId: number;
  from_path: string;
  to_path: string;
}

export function useCreateRedirect() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ siteId, ...payload }: CreateRedirectPayload) => {
      const { data } = await api.post(
        `/api/v2/sites/${siteId}/redirects`,
        payload,
      );
      return data;
    },
    onSuccess: (_, { siteId }) => {
      // @ts-ignore
      queryClient.invalidateQueries(["site", siteId, "redirects"]);
    },
  });
}
