import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

interface UpdateContactFormPayload {
  siteId: number | string;
  contact_form_enabled: boolean;
  contact_form_ip_address: boolean;
  contact_form_email: string;
}

export function useUpdateContactForm() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ siteId, ...payload }: UpdateContactFormPayload) => {
      const { data } = await api.patch(`/api/v2/sites/${siteId}/contact-form`, {
        site: payload,
      });
      return data;
    },
    onSuccess: (_data, variables) => {
      // @ts-ignore
      queryClient.invalidateQueries(["site", variables.siteId, "contact-form"]);
    },
  });
}
