import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

export const useDeleteUser = () =>
  useMutation({
    mutationKey: ["deleteUser"],
    mutationFn: async () => {
      await api.delete(`/api/v2/users/me`);
    },
    onSuccess: () => {
      window.location.href = "/logout"; // Redirect after account deletion
    },
    onError: (error) => {
      console.error("Failed to delete account:", error);
    },
  });
