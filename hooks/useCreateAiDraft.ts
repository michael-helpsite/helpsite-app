import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";

interface AiDraftParams {
  site_id: string;
  article_id?: string;
  title: string;
  outline: string;
}

export function useCreateAiDraft() {
  return useMutation({
    mutationFn: async (aiDraftParams: AiDraftParams) => {
      const { data } = await api.post(`/api/v2/ai_drafts`, {
        ai_draft: aiDraftParams,
      });
      return data;
    },
  });
}
