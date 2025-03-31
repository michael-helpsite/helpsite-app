import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useUpdateTemplate() {
  const queryClient = useQueryClient();

  return useMutation(
    async ({
      templateId,
      payload,
      method = "POST",
    }: {
      templateId: string;
      payload: any;
      method?: string;
    }) => {
      const { data } = await api({
        url: `/templates/${templateId}`,
        method: method, // Use POST or PATCH based on the method argument
        data: payload,
      });
      return data;
    },
    {
      onSuccess: () => {
        // Invalidate queries to ensure the data stays fresh
        queryClient.invalidateQueries(["template"]);
      },
    },
  );
}
