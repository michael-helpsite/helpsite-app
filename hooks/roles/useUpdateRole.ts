import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/axios';

export function useUpdateRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...payload }: any) => {
      const { data } = await api.patch(`/api/v2/roles/${id}`, payload);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["roles"]);
    },
  });
}
