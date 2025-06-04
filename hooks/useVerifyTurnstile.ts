import { useMutation } from "@tanstack/react-query";

const verifyTurnstileToken = async (token: string) => {
  const response = await fetch("/api/verify-turnstile", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token }),
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Turnstile verification failed");
  }

  return data;
};

export function useVerifyTurnstile() {
  return useMutation({
    mutationFn: (token: string) => verifyTurnstileToken(token),
  });
}
