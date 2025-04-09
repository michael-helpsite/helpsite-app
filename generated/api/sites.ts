import api from "@/lib/axios";

export async function getSites() {
  return api.get("/api/v2/sites");
}

export async function getSiteById(siteId: string | number) {
  return api.get(`/api/v2/sites/${siteId}`);
}

export async function createSite(payload: any) {
  return api.post("/api/v2/sites", payload);
}

export async function updateSite(siteId: string | number, payload: any) {
  return api.patch(`/api/v2/sites/${siteId}`, payload);
}

export async function getEditorKeys(siteId: string | number) {
  return api.get(`/api/v2/sites/${siteId}/get_editor_keys`);
}

export async function getCategoriesBySiteId(siteId: string | number) {
  return api.get(`/api/v2/sites/${siteId}/categories`);
}

export async function createCategory(siteId: string | number, payload: any) {
  return api.post(`/api/v2/sites/${siteId}/categories`, payload);
}

export async function updateCategory(
  siteId: string | number,
  categoryId: string | number,
  payload: any,
) {
  return api.patch(`/api/v2/sites/${siteId}/categories/${categoryId}`, payload);
}

export async function deleteCategory(
  siteId: string | number,
  categoryId: string | number,
) {
  return api.delete(`/api/v2/sites/${siteId}/categories/${categoryId}`);
}

export async function getArticles(siteId: string | number) {
  return api.get(`/api/v2/sites/${siteId}/articles`);
}

export async function getSiteTemplates(
  siteId: string | number,
  templateId?: string | number,
) {
  return api.get(`/api/v2/sites/${siteId}/templates/${templateId ?? ""}`);
}

export async function updateSiteTemplates(
  siteId: string | number,
  templateId: string | number,
  payload: any,
) {
  return api.patch(`/api/v2/sites/${siteId}/templates/${templateId}`, payload);
}

export async function getPrivacy(siteId: string | number) {
  return api.get(`/api/v2/sites/${siteId}/privacy`);
}

export async function updatePrivacy(siteId: string | number, payload: any) {
  return api.patch(`/api/v2/sites/${siteId}/privacy`, payload);
}

export async function getContactForm(siteId: string | number) {
  return api.get(`/api/v2/sites/${siteId}/contact-form`);
}

export async function updateContactForm(siteId: string | number, payload: any) {
  return api.patch(`/api/v2/sites/${siteId}/contact-form`, payload);
}
