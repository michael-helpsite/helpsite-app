import { useEffect, useMemo } from "react";
import { useSession } from "next-auth/react";
import { useEditorCredentials } from "@/hooks/useEditorCredentials";

export const useSiteCredentials = (siteId) => {
  const { data: session, status, update } = useSession();

  // Only fetch if credentials don't exist in the session
  const shouldFetch =
    status == "authenticated" &&
    (!session?.credentials || siteId !== session?.site_id);
  console.log(session);
  const {
    data: fetchedCredentials,
    isLoading,
    error,
  } = useEditorCredentials(siteId, shouldFetch);

  // Use session credentials if available, otherwise use fetched credentials
  const siteCredentials = useMemo(() => {
    return session?.credentials ?? fetchedCredentials;
  }, [session?.credentials, fetchedCredentials]);

  // Update session only if new credentials are fetched
  useEffect(() => {
    if (siteId && fetchedCredentials && siteId !== session?.site_id) {
      update({ site_id: siteId, credentials: fetchedCredentials });
    }
  }, [siteId, fetchedCredentials, session?.site_id, update]);

  return { siteCredentials, isLoading, error };
};
