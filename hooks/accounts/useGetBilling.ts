import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export const useGetBilling = (activeTab: boolean) => {
  return useQuery({
    queryKey: ["billing"],
    queryFn: async () => {
      const response = await api.get("/api/v2/accounts/billing");
      return response.data;
    },
    enabled: activeTab,
  });
};
