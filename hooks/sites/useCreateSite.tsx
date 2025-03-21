import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

interface CreateSiteParams {
  title: string;
  website_url: string;
  subdomain: string;
  cname?: string;
  hide_branding?: boolean;
  logo_url?: string;
  favicon_url?: string;
}

export const useCreateSite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["createSite"],
    mutationFn: async (siteData: CreateSiteParams) => {
      const { data } = await api.post(`/api/v2/sites`, siteData);
      return data;
    },
    onSuccess: () => {
      // @ts-ignore
      queryClient.invalidateQueries(["sites"]); // Refresh site list
    },
    onError: (error) => {
      console.error("Failed to create site:", error);
    },
  });
};
