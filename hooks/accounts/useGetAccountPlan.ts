import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export const useGetAccountPlan = () => {
  return useQuery({
    queryKey: ["account-plan"],
    queryFn: async () => {
      const response = await api.get("/api/v2/accounts/plan");
      return response.data;
    },
  });
};
