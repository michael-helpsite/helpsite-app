import { useMutation } from '@tanstack/react-query';
import api from '@/lib/axios';

export function useUpdateRole() {
  return useMutation({
    mutationFn: async ({ id, ...payload }: any) => {
      const { data } = await api.patch(`/api/v2/roles/${id}`, payload);
      return data;
    },
  });
}
