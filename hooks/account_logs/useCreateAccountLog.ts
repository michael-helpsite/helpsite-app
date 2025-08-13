import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

interface AccountLogPayload {
  event_type: string;
  message: string;
  metadata?: Record<string, any>;
}

export function useCreateAccountLog(accountId: string | number) {
  return useMutation({
    mutationFn: async (payload: AccountLogPayload) => {
      const { data } = await api.post(`/api/v2/accounts/${accountId}/account_logs`, {
        account_log: payload,
      });
      return data;
    },
  });
}
