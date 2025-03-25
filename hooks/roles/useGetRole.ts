import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

interface Role {
  id: number;
  name: string;
}

const fetchRole = async (roleId: number): Promise<Role> => {
  const { data } = await api.get(`/api/v2/roles/${roleId}/edit`);
  return data;
};

export function useGetRole(roleId: number) {
  return useQuery({
    queryKey: ["role", roleId],
    queryFn: () => fetchRole(roleId),
    enabled: !!roleId, // prevents running query if roleId is undefined/null
  });
}
