import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

interface UpdateSiteParams {
  siteId: string;
  // @ts-ignore
  data: Partial<CreateSiteParams>;
}

export const useUpdateSite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["updateSite"],
    mutationFn: async ({ siteId, data }: UpdateSiteParams) => {
      const { data: updatedSite } = await api.patch(
        `/api/v2/sites/${siteId}`,
        data,
      );
      return updatedSite;
    },
    onSuccess: (_, { siteId }) => {
      // @ts-ignore
      queryClient.invalidateQueries(["site", siteId]); // Refresh updated site
      // @ts-ignore
      queryClient.invalidateQueries(["sites"]); // Refresh all sites
    },
    onError: (error) => {
      console.error("Failed to update site:", error);
    },
  });
};
