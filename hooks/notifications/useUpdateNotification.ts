import { useMutation } from "@tanstack/react-query";
import { TypedSupabaseClient } from "@/utils/types";
import { TablesUpdate } from "@/utils/database.types";

type UpdateNotificationInput = {
  id: number;
  payload: TablesUpdate<"user_notifications">;
};

export const useUpdateNotification = (client: TypedSupabaseClient) => {
  return useMutation({
    mutationFn: async ({ id, payload }: UpdateNotificationInput) => {
      const { data, error } = await client
        .from("user_notifications")
        .update(payload)
        .eq("id", id)
        .select("*")
        .single();

      if (error || !data) throw error;
      return data;
    },
  });
};
