"use client";

import React, { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Loader2Icon, ArrowLeft } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { useArticleVersions } from "@/hooks/articles/useArticleVersions";
import AddToVersionHistoryModal from "@/components/articles/add-to-version-history-modal";
import { useRouter } from "next/navigation";
import { LoadingButton } from "@/components/loading-button";
import { useApplyArticleVersion } from "@/hooks/articles/useApplyArticleVersion";
import { useUpdateArticle } from "@/hooks/useUpdateArticle";
import { renderErrorList } from "@/lib/formatter";
import { ToastAction } from "@/components/ui/toast";

export function VersionHistorySheet({
  open,
  onClose,
  siteId,
  articleId,
  refetch,
}: {
  open: boolean;
  onClose: () => void;
  siteId: string | number | any;
  articleId: string | number;
  refetch?: any;
}) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const router = useRouter();
  const [isAddToHistoryOpen, setIsAddToHistoryOpen] = useState(false);
  const [previewVersion, setPreviewVersion] = useState<any | null>(null);

  const { mutateAsync: mutateUpdateAsync } = useUpdateArticle(
    siteId,
    articleId.toString(),
  );
  const { data: versions = [], isLoading } = useArticleVersions(
    siteId,
    articleId,
  );
  const { mutateAsync: mutateApply, isPending: isPendingMutateApply } =
    useApplyArticleVersion(siteId, articleId);

  const handleApplyVersion = async (versionId: string | number) => {
    try {
      await mutateApply(versionId);
      toast({
        title: "Version applied",
        description: `Version ID ${versionId} has been reverted successfully.`,
      });
      refetch();
      queryClient.refetchQueries({ queryKey: ["articles", siteId] });
      onClose();
    } catch (error: any) {
      toast({
        title: "Failed to apply version",
        description: error?.message ?? "An unexpected error occurred.",
        variant: "destructive",
      });
    }
  };

  const handleAutoSave = async (payload: any) => {
    try {
      await mutateUpdateAsync(payload);
      queryClient.refetchQueries({ queryKey: ["articles", siteId] });
      queryClient.refetchQueries({ queryKey: ["article", siteId, articleId] });
      queryClient.refetchQueries({
        queryKey: ["article_versions", siteId, articleId],
      });
    } catch (error: any) {
      const { errors } = error?.response?.data || {};
      toast({
        title: "Something went wrong",
        description: renderErrorList(errors),
        variant: "destructive",
        action: <ToastAction altText="Try again">Try again</ToastAction>,
      });
    }
  };

  const handleAddToVersionHistory = async (form: {
    title: string;
    description: string;
  }) => {
    try {
      const payload = {
        article: {
          title: form.title,
          text: form.description,
          save_type: "manual_add",
        },
      };
      await handleAutoSave(payload);
      queryClient.refetchQueries({
        queryKey: ["article_versions", siteId, articleId],
      });
      queryClient.refetchQueries({ queryKey: ["articles", siteId] });
      queryClient.refetchQueries({ queryKey: ["article", siteId, articleId] });
      toast({
        title: "Version added",
        description: "This version was saved to history.",
      });
    } catch (error: any) {
      const { errors } = error?.response?.data || {};
      toast({
        title: "Something went wrong",
        description: renderErrorList(errors),
        variant: "destructive",
        action: <ToastAction altText="Try again">Try again</ToastAction>,
      });
    }
  };

  return (
    <>
      <Sheet open={open} onOpenChange={onClose}>
        <SheetContent
          side="right"
          className="w-full h-full sm:max-w-[681px] p-0 pt-4 sm:pt-5 flex flex-col"
        >
          <SheetHeader className="sm:h-[80px] h-[70px] px-6 border-b flex items-center justify-between">
            {previewVersion ? (
              <div className="flex flex-col mr-auto">
                <div className="flex items-center space-x-2">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setPreviewVersion(null)}
                    className="p-0"
                  >
                    <ArrowLeft className="w-5 h-5" strokeWidth={2.5} />
                  </Button>
                  <p className="text-[18px] font-semibold text-black">
                    {previewVersion.created_at_human}
                  </p>
                </div>
                <p className="text-[13px] sm:text-[14px] text-gray-500 pl-8 sm:pl-[34px] ml-[-160px] sm:ml-[-20px]">
                  Saved by {previewVersion.saved_by}
                </p>
              </div>
            ) : (
              <div className="flex items-center justify-between w-full">
                <SheetTitle className="text-base text-[18px]">
                  Drafts & Version History
                </SheetTitle>
              </div>
            )}
          </SheetHeader>

          <div className="flex-1 overflow-auto px-4 sm:px-4 py-1">
            {isLoading ? (
              <div className="flex justify-center py-8">
                <Loader2Icon className="animate-spin" />
              </div>
            ) : previewVersion ? (
              <div className="px-1 py-1">
                <h2 className="text-[24px] font-bold mb-2">
                  {previewVersion.title}
                </h2>
                <div
                  className="text-gray-500 whitespace-pre-wrap leading-relaxed text-[14px]"
                  dangerouslySetInnerHTML={{ __html: previewVersion.text }}
                />
              </div>
            ) : (
              <div className="ml-[-6.5rem]">
                {versions.map((version: any) => {
                  const isCurrent = version.isCurrent;
                  const hasMilestone =
                    version.save_type === "milestone" ||
                    version.save_type === "manual_add";

                  return (
                    <div
                      key={version.id}
                      className="relative pl-8 sm:pl-32 py-1 group"
                    >
                      <div
                        className={`
  flex flex-col sm:flex-row items-start mb-1 group-last:before:hidden 
  before:absolute before:left-2 sm:before:left-0 before:h-full before:px-px before:bg-slate-300 
  sm:before:ml-[6.5rem] before:self-start before:-translate-x-1/2 before:translate-y-3
  ${
    hasMilestone
      ? "after:absolute after:left-2 sm:after:left-0 after:w-[6px] after:h-[6px] after:bg-white after:border-[2px] after:border-[color:var(--HelpSite-sidebar-ring,#A1A1AA)] after:box-content after:rounded-full sm:after:ml-[6.5rem] after:-translate-x-1/2 after:translate-y-1"
      : ""
  }
`}
                      >
                        {version.save_type === "manual_add" ? (
                          <div className="flex gap-[16px] mt-[-12px]">
                            <Avatar className="w-10 h-10">
                              {version.avatar_url ? (
                                <AvatarImage
                                  src={version.avatar_url}
                                  alt={version.saved_by}
                                  height={40}
                                  width={40}
                                />
                              ) : (
                                <AvatarFallback>
                                  {version.saved_by?.[0]?.toUpperCase() ?? "?"}
                                </AvatarFallback>
                              )}
                            </Avatar>
                            <div>
                              <p className="text-sm font-semibold text-black leading-none">
                                {version.title || "<Title>"}
                              </p>
                              <p className="text-sm text-muted-foreground truncate">
                                {(version.text || "<Description>").slice(
                                  0,
                                  60,
                                ) + (version.text?.length > 20 ? "…" : "")}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {version.saved_by}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {version.created_at_human}
                              </p>
                            </div>
                          </div>
                        ) : (
                          <div className="flex gap-[16px] items-center mt-[-12px]">
                            <Avatar className="w-10 h-10">
                              {version.avatar_url ? (
                                <AvatarImage
                                  src={version.avatar_url}
                                  alt={version.saved_by}
                                  height={40}
                                  width={40}
                                />
                              ) : (
                                <AvatarFallback>
                                  {version.saved_by?.[0]?.toUpperCase() ?? "?"}
                                </AvatarFallback>
                              )}
                            </Avatar>
                            <div>
                              <p className="text-sm font-medium leading-none text-foreground truncate mb-[2px]">
                                {version.created_at_human}
                              </p>
                              <p className="text-sm font-normal leading-[20px] text-muted-foreground truncate">
                                {version.saved_by}
                              </p>
                            </div>
                          </div>
                        )}

                        {!isCurrent && (
                          <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => setPreviewVersion(version)}
                            >
                              Open Version
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t bg-white px-6 py-6 flex items-center justify-between">
            <Button type="button" variant="ghost" onClick={onClose}>
              Close
            </Button>
            {previewVersion ? (
              <LoadingButton
                type="button"
                variant="outline"
                onClick={() => handleApplyVersion(previewVersion.id)}
                loading={isPendingMutateApply}
                disabled={previewVersion.isCurrent}
              >
                Revert to this version
              </LoadingButton>
            ) : (
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsAddToHistoryOpen(true)}
              >
                + Add to version history
              </Button>
            )}
          </div>
        </SheetContent>
      </Sheet>

      <AddToVersionHistoryModal
        open={isAddToHistoryOpen}
        onClose={() => setIsAddToHistoryOpen(false)}
        onSave={handleAddToVersionHistory}
      />
    </>
  );
}
