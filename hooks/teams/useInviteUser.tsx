import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

interface InviteUserInput {
  email: string;
  role: string;
}

export function useInviteUser() {
  return useMutation({
    mutationFn: async (data: InviteUserInput) => {
      const response = await api.post("/api/invitations", {
        user: {
          email: data.email,
          custom_or_static_role_id: data.role,
        },
      });
      return response.data;
    },
  });
}
