import { useEffect, useMemo } from "react";
import { useSession } from "next-auth/react";
import { useEditorCredentials } from "@/hooks/useEditorCredentials";

export const useSiteCredentials = (siteId) => {
  const { data: session, status, update } = useSession();
  const {
    data: editorCredentials,
    isLoading,
    error,
  } = useEditorCredentials(siteId);

  // Memoize credentials to prevent unnecessary recalculations
  const siteCredentials = useMemo(() => {
    return session?.credentials ?? editorCredentials;
  }, [session?.credentials, editorCredentials]);

  useEffect(() => {
    if (siteId && siteId !== session?.site_id) {
      update((prevSession) => ({
        ...prevSession,
        site_id: siteId, // Update only when siteId changes
        credentials: editorCredentials, // Store credentials globally, not per siteId
      }));
    }
  }, [siteId, editorCredentials, session?.site_id, update]);

  return { siteCredentials, isLoading, error };
};
