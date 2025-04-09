import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

type SignupCredentials = {
  email: string;
  password: string;
  full_name?: string;
};

const signupUser = async (credentials: SignupCredentials) => {
  const res = await api.post("/api/signup", { user: credentials });
  return res.data;
};

export function useSignup() {
  return useMutation({ mutationFn: signupUser });
}
