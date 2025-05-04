import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

const fetchRole = async (roleId: number): Promise<any> => {
  const { data } = await api.get(`/api/v2/roles/${roleId}/edit`);
  return data;
};

export function useGetRole(roleId: number) {
  return useQuery({
    queryKey: ["role", roleId],
    queryFn: () => fetchRole(roleId),
    enabled: !!roleId,
  });
}
