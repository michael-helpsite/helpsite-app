import { useMutation } from "@tanstack/react-query";
import { TypedSupabaseClient } from "@/utils/types";
import { TablesInsert } from "@/utils/database.types";

type NotificationPayload = TablesInsert<"user_notifications">;

export const useCreateNotification = (client: TypedSupabaseClient) => {
  return useMutation({
    mutationFn: async (payload: NotificationPayload) => {
      const { data, error } = await client
        .from("user_notifications")
        .insert([payload])
        .select("*")
        .single();

      if (error || !data) throw error;
      return data;
    },
  });
};
