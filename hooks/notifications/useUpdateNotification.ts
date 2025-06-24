import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useUpdateNotification() {
  return useMutation({
    mutationFn: async ({ notificationId, payload }: any) => {
      const { data } = await api.patch(
        `/api/v2/notifications/${notificationId}`,
        payload,
      );
      return data;
    },
  });
}
