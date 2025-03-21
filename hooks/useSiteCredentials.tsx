import { useEffect, useMemo } from "react";
import { useSession } from "next-auth/react";
import { useEditorCredentials } from "@/hooks/useEditorCredentials";

export const useSiteCredentials = (siteId: unknown) => {
  const { data: session, status, update } = useSession();

  // Only fetch if credentials don't exist in the session

  const shouldFetch =
    status == "authenticated" &&
    // @ts-ignore
    (!session?.credentials || siteId !== session?.site_id);
  const {
    data: fetchedCredentials,
    isLoading,
    error,
  } = useEditorCredentials(siteId, shouldFetch);

  // Use session credentials if available, otherwise use fetched credentials
  const siteCredentials = useMemo(() => {
    // @ts-ignore
    return session?.credentials ?? fetchedCredentials;
  }, [
    // @ts-ignore
    session?.credentials,
    fetchedCredentials,
  ]);

  // Update session only if new credentials are fetched
  useEffect(() => {
    // @ts-ignore
    if (siteId && fetchedCredentials && siteId !== session?.site_id) {
      update({ site_id: siteId, credentials: fetchedCredentials });
    }
  }, [
    siteId,
    fetchedCredentials,
    // @ts-ignore
    session?.site_id,
    update,
  ]);

  return { siteCredentials, isLoading, error };
};
