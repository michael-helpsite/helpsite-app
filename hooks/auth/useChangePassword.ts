import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

const changePassword = async (payload: any) => {
  const res = await api.post("/api/change_password", {
    user: payload,
  });
  return res.data;
};

export function useChangePassword() {
  return useMutation({ mutationFn: changePassword });
}
