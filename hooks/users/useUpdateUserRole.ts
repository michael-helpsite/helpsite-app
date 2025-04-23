import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

type UpdateUserRolePayload = {
  userId: number;
  custom_or_static_role_id: number;
};

type UpdateUserRoleResponse = {
  message: string;
  updated: boolean;
};

export const useUpdateUserRole = () => {
  return useMutation({
    mutationFn: async ({
      userId,
      custom_or_static_role_id,
    }: UpdateUserRolePayload): Promise<UpdateUserRoleResponse> => {
      const response = await api.patch(`/api/v2/accounts/users/${userId}`, {
        user: {
          custom_or_static_role_id,
        },
      });
      return response.data;
    },
  });
};
