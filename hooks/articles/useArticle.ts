import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

/**
 * Fetches data from the given API endpoint.
 * @param {string} url - The API URL to fetch from.
 * @param {Record<string, any>} [params] - Optional query parameters.
 */
const fetchData = async (url: string, params?: Record<string, any>) => {
  const queryString = params ? `?${new URLSearchParams(params)}` : "";
  const { data } = await api.get(`${url}${queryString}`);
  return data;
};

/**
 * Fetches a single article.
 * @param {number | string} siteId - The site ID.
 * @param {number | string} articleId - The article ID.
 */
export const useArticle = (
  siteId: number | string,
  articleId: number | string,
) =>
  useQuery({
    queryKey: ["article", siteId, articleId],
    queryFn: () => fetchData(`/api/v2/sites/${siteId}/articles/${articleId}`),
    staleTime: 86_400_000, // Cache for 1 day
    enabled: Boolean(siteId && articleId),
  });

/**
 * Fetches all articles with optional filters.
 * @param {number | string} siteId - The site ID.
 * @param {Record<string, any>} [filters] - Filtering options.
 */
export const useArticles = (
  siteId: number | string,
  filters: Record<string, any> = {},
) =>
  useQuery({
    queryKey: ["articles", siteId, filters],
    queryFn: () => fetchData(`/api/v2/sites/${siteId}/articles`, filters),
    staleTime: 300_000, // Cache for 5 minutes
  });

/**
 * Generic mutation hook for creating, updating, and deleting articles.
 * @param {Object} params - Configuration parameters for the mutation.
 * @param {number | string} params.siteId - The site ID.
 * @param {number | string} [params.articleId] - The article ID (optional for create).
 * @param {"post" | "put" | "delete"} params.method - The HTTP method.
 * @param {string} params.mutationKey - The mutation key for React Query.
 * @param {string} params.url - The API URL endpoint.
 */
const useArticleMutation = ({
  siteId,
  articleId,
  method,
  mutationKey,
  url,
}: {
  siteId: number | string;
  articleId?: number | string;
  method: "post" | "put" | "delete";
  mutationKey: string;
  url: string;
}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: [mutationKey, siteId, articleId],
    mutationFn: async (data?: Record<string, any>) => {
      const response =
        method === "delete"
          ? await api.delete(url)
          : await api[method](url, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["articles", siteId]); // Refresh article list
      if (articleId)
        queryClient.invalidateQueries(["article", siteId, articleId]); // Refresh single article if updated/deleted
    },
  });
};

// **Article Actions Hooks**

// ✅ Create a new article
export const useSaveArticle = (siteId: number | string) =>
  useArticleMutation({
    siteId,
    method: "post",
    mutationKey: "saveArticle",
    url: `/api/v2/sites/${siteId}/articles`,
  });

// ✅ Update an existing article
export const useUpdateArticle = (
  siteId: number | string,
  articleId: number | string,
) =>
  useArticleMutation({
    siteId,
    articleId,
    method: "put",
    mutationKey: "updateArticle",
    url: `/api/v2/sites/${siteId}/articles/${articleId}`,
  });

// ✅ Delete an article
export const useDeleteArticle = (
  siteId: number | string,
  articleId: number | string,
) =>
  useArticleMutation({
    siteId,
    articleId,
    method: "delete",
    mutationKey: "deleteArticle",
    url: `/api/v2/sites/${siteId}/articles/${articleId}`,
  });
