import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

interface Role {
  id: number;
  name: string;
}

const fetchRole = async (roleId: number): Promise<Role> => {
  const { data } = await api.get(`/api/v2/roles/${roleId}`);
  return data;
};

export function useGetRole(roleId: number) {
  return useQuery<Role>(["role", roleId], () => fetchRole(roleId));
}
