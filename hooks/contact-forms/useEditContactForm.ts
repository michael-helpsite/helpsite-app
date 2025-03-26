import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useEditContactForm(siteId: number) {
    return useQuery({
      queryKey: ["site", siteId, "contact-form"],
      queryFn: async () => {
        const { data } = await api.get(
          `/api/v2/sites/${siteId}/edit-contact-form`,
        );
        return data; // Should return { contact_form_enabled, contact_form_ip_address, contact_form_email }
      },
    });
}
