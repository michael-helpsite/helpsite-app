import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export const useGetAccount = () => {
  return useQuery({
    queryKey: ["account"],
    queryFn: async () => {
      const response = await api.get("/api/v2/accounts");
      return response.data;
    },
  });
};
