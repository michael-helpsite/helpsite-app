import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export const useTeamMembers = () => {
  return useQuery({
    queryKey: ["team-members"],
    queryFn: async () => {
      const { data } = await api.get("/api/v2/team");
      return data;
    },
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
  });
};
