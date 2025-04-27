import { useQuery } from "@tanstack/react-query";

export function useFlashMessage() {
  return useQuery({
    queryKey: ["flash-message"],
    queryFn: async () => {
      const res = await fetch("/api/flash");
      if (!res.ok) {
        throw new Error("Failed to load flash message");
      }
      const json = await res.json();
      return json;
    },
  });
}
