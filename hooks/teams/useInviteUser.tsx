import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export function useInviteUser() {
  return useMutation({
    mutationFn: async (data: any) => {
      const response = await api.post("/api/invitations", {
        user: {
          account_id: data.account_id,
          email: data.email,
          custom_or_static_role_id: data.role,
        },
      });
      return response.data;
    },
  });
}
