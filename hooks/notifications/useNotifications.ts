import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { TypedSupabaseClient } from "@/utils/types";
import { Tables } from "@/utils/database.types";

type Notification = Tables<"user_notifications">;

export const useNotifications = (
  client: TypedSupabaseClient,
  userId?: number,
) => {
  const query = useQuery<Notification[]>({
    queryKey: ["user_notifications", userId],
    queryFn: async () => {
      const { data, error } = await client
        .from("user_notifications")
        .select("*")
        .eq("user_id", userId!)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
    enabled: !!userId,
  });

  useEffect(() => {
    if (!userId) return;

    const channel = client
      .channel(`user_notifications:user:${userId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "user_notifications",
          filter: `user_id=eq.${userId}`,
        },
        (payload: any) => {
          console.log("Subscription payload:", payload);
          query.refetch();
        },
      )
      .subscribe((status) => {
        console.log("Subscription status:", status);
      });

    return () => {
      client.removeChannel(channel);
    };
  }, [client, userId, query]);

  return query;
};
