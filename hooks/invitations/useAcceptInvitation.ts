import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

export const useAcceptInvitation = (invitationToken: string) => {
  return useQuery({
    queryKey: ["invitation-accept", invitationToken],
    queryFn: async () => {
      const response = await api.get("/api/invitation/accept", {
        params: { invitation_token: invitationToken },
      });
      return response.data;
    },
    enabled: !!invitationToken,
  });
};
