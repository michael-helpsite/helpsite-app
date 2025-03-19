import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

const fetchUser = async () => {
  const { data } = await api.get(`/api/v2/users/me`);
  return data;
};

export const useUser = () =>
  useQuery({
    queryKey: ["user"],
    queryFn: fetchUser,
    staleTime: 86_400_000, // 1 day
  });
