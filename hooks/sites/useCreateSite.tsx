import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export const useCreateSite = () => {
  return useMutation({
    mutationKey: ["createSite"],
    mutationFn: async (siteData: any) => {
      const { data } = await api.post(`/api/v2/sites`, siteData);
      return data;
    },
    retry: false
  });
};
