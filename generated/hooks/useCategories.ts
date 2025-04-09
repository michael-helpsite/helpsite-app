import { useQuery, useMutation } from "@tanstack/react-query";
import {
  getCategoriesBySiteId,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../api/sites";

// Fetch categories for a specific site
export function useCategories(siteId: string | number) {
  return useQuery({
    queryKey: ["categories", siteId],
    queryFn: () => getCategoriesBySiteId(siteId),
    enabled: !!siteId,
  });
}

// Create a category under a site
export function useCreateCategory(siteId: string | number) {
  return useMutation({
    mutationFn: (payload: any) => createCategory(siteId, payload),
  });
}

// Update a specific category
export function useUpdateCategory(
  siteId: string | number,
  categoryId: string | number,
) {
  return useMutation({
    mutationFn: (payload: any) => updateCategory(siteId, categoryId, payload),
  });
}

// Delete a specific category
export function useDeleteCategory(
  siteId: string | number,
  categoryId: string | number,
) {
  return useMutation({
    mutationFn: () => deleteCategory(siteId, categoryId),
  });
}
