import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useUpdatePrivacy(siteId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: {
      mode: string;
      shared_password?: string;
      login_url?: string;
    }) => {
      const { data } = await api.patch(`/api/v2/sites/${siteId}/privacy`, {
        site: payload,
      });
      return data;
    },
    onSuccess: () => {
      // @ts-ignore
      queryClient.invalidateQueries(["site", siteId, "privacy"]);
    },
  });
}
