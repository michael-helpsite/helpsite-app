import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

type ForgotPasswordPayload = {
  email: string;
};

const forgotPassword = async (payload: ForgotPasswordPayload) => {
  const res = await api.post("/api/forgot_password", {
    user: payload,
  });
  return res.data;
};

export function useForgotPassword() {
  return useMutation({ mutationFn: forgotPassword });
}
