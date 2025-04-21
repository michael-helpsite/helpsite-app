import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export const useDeleteSite = () => {
  return useMutation({
    mutationKey: ["deleteSite"],
    mutationFn: async (siteId: string) => {
      await api.delete(`/api/v2/sites/${siteId}`);
    },
  });
};
