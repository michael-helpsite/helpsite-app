import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

interface UpdateUserParams {
  full_name?: string;
  email?: string;
  password?: string;
  password_confirmation?: string;
  current_password?: string;
}

export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["updateUser"],
    mutationFn: async (userData: UpdateUserParams) => {
      const { data } = await api.patch(`/api/v2/users/me`, userData);
      return data;
    },
    onSuccess: (updatedUser) => {
      queryClient.setQueryData(["user"], updatedUser); // Update user cache
      queryClient.invalidateQueries(["user"]); // Ensure fresh data
    },
    onError: (error) => {
      console.error("Failed to update user:", error);
    },
  });
};
