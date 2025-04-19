import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

interface UpdateSiteParams {
  siteId: string;
  // @ts-ignore
  data: Partial<CreateSiteParams>;
}

export const useUpdateSite = () => {
  return useMutation({
    mutationKey: ["updateSite"],
    mutationFn: async ({ siteId, data }: UpdateSiteParams) => {
      const { data: updatedSite } = await api.patch(
        `/api/v2/sites/${siteId}`,
        data,
      );
      return updatedSite;
    },
  });
};
