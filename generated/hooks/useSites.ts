import { useQuery, useMutation } from "@tanstack/react-query";
import {
  getSites,
  getSiteById,
  createSite,
  updateSite,
  getEditorKeys,
} from "../api/sites";

// Fetch all sites
export function useSites() {
  return useQuery({
    queryKey: ["sites"],
    queryFn: getSites,
  });
}

// Fetch one site by ID
export function useSite(siteId: string | number) {
  return useQuery({
    queryKey: ["sites", siteId],
    queryFn: () => getSiteById(siteId),
    enabled: !!siteId,
  });
}

// Create a new site
export function useCreateSite() {
  return useMutation({
    mutationFn: createSite,
  });
}

// Update an existing site
export function useUpdateSite(siteId: string | number) {
  return useMutation({
    mutationFn: (payload: any) => updateSite(siteId, payload),
  });
}

// Get editor keys for a site
export function useEditorKeys(siteId: string | number) {
  return useQuery({
    queryKey: ["editor-keys", siteId],
    queryFn: () => getEditorKeys(siteId),
    enabled: !!siteId,
  });
}
