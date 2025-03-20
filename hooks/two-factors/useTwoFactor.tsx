import { useQuery } from "@tanstack/react-query";
import api from "@/lib/axios";

const fetchTwoFactor = async () => {
  const { data } = await api.get(`/api/v2/two_factors`);
  return data;
};

export const useTwoFactor = () =>
  useQuery({
    queryKey: ["two-factor"],
    queryFn: fetchTwoFactor,
    staleTime: 86_400_000, // 1 day
  });
