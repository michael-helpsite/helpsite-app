import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

interface UpdateContactFormPayload {
  siteId: number | string | string[];
  contact_form_enabled: boolean;
  contact_form_ip_address: boolean;
  contact_form_email: string;
}

export function useUpdateContactForm() {
  return useMutation({
    mutationFn: async ({ siteId, ...payload }: UpdateContactFormPayload) => {
      const { data } = await api.patch(`/api/v2/sites/${siteId}/contact-form`, {
        site: payload,
      });
      return data;
    },
  });
}
