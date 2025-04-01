import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useSaveTemplate(
  siteId: string | string[] | undefined,
  templateId: string,
) {
  return useMutation({
    mutationKey: ["saveTemplate", siteId],
    mutationFn: async (data: any) => {
      const response = await api.post(
        `/api/v2/sites/${siteId}/templates/${templateId}`,
        data,
      );
      return response.data;
    },
  });
}
