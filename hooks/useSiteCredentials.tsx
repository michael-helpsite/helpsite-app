import { useEditorCredentials } from "@/hooks/useEditorCredentials";

export const useSiteCredentials = (siteId: unknown) => {
  const {
    data: siteCredentials,
    isLoading,
    error,
  } = useEditorCredentials(siteId, true); // Always fetch fresh

  return { siteCredentials, isLoading, error };
};
