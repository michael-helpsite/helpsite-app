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
import {
  Timeline,
  TimelineContent,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
  TimelineTitle,
} from "@/components/ui/timeline";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { LoadingButton } from "@/components/loading-button";
import { useApplyArticleVersion } from "@/hooks/articles/useApplyArticleVersion";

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
  const [previewVersion, setPreviewVersion] = useState<any | null>(null);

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

      queryClient.refetchQueries({
        queryKey: ["articles", siteId],
      });
      onClose();
    } catch (error: any) {
      toast({
        title: "Failed to apply version",
        description: error?.message ?? "An unexpected error occurred.",
        variant: "destructive",
      });
    }
  };

  return (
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

        <div className="flex-1 overflow-auto">
          {isLoading ? (
            <div className="p-6 flex justify-center">
              <Loader2Icon className="animate-spin" />
            </div>
          ) : previewVersion ? (
            <div className="p-8">
              <h2 className="text-[24px] font-bold mb-2">
                {previewVersion.title}
              </h2>
              <div
                className="text-gray-500 whitespace-pre-wrap leading-relaxed text-[14px]"
                dangerouslySetInnerHTML={{ __html: previewVersion.text }}
              />
            </div>
          ) : (
            <div className="p-6">
              <Timeline defaultValue={0}>
                {versions.map((version: any, index: number) => {
                  const hasMilestone = !!version.title;
                  const isCurrent = version.isCurrent;

                  return (
                    <TimelineItem key={version.id} step={index + 1}>
                      <TimelineHeader>
                        {hasMilestone ? (
                          <>
                            <TimelineSeparator className="bg-[#e0e0e0] w-[2px] min-h-[50px]" />
                            <TimelineIndicator
                              className={cn(
                                "w-3.5 h-3.5 mt-[2px]",
                                isCurrent
                                  ? "bg-blue-600 border-blue-600"
                                  : "bg-white border border-[#a1a1aa]",
                              )}
                            />
                          </>
                        ) : (
                          <div className="w-[2px] min-h-[50px] bg-[#e0e0e0] ml-[6px] rounded-sm" />
                        )}

                        {isCurrent && (
                          <TimelineTitle className="text-sm font-medium text-blue-600 ml-3">
                            Current Version
                          </TimelineTitle>
                        )}
                      </TimelineHeader>

                      <TimelineContent>
                        <div className="group flex gap-4 items-center p-2 pr-4 rounded-lg hover:bg-gray-100 transition">
                          {/* Avatar */}
                          <Avatar className="w-10 h-10 shrink-0">
                            {version.avatar_url ? (
                              <AvatarImage
                                src={version.avatar_url}
                                alt={version.saved_by}
                              />
                            ) : (
                              <AvatarFallback>
                                {version.saved_by?.charAt(0).toUpperCase()}
                              </AvatarFallback>
                            )}
                          </Avatar>

                          {/* Metadata */}
                          <div className="flex flex-col flex-1">
                            <p className="text-sm text-gray-700 font-medium">
                              {version.created_at_human}
                            </p>
                            {version.title && (
                              <button
                                type="button"
                                className="text-sm font-bold text-black text-left hover:underline"
                                onClick={() => {
                                  router.push(
                                    `/sites/${siteId}/articles/${version.article_id}/edit`,
                                  );
                                  onClose();
                                }}
                              >
                                {version.title}
                              </button>
                            )}
                            <p className="text-sm text-gray-500">
                              {version.saved_by}
                            </p>
                          </div>

                          {/* Open Version (on hover) */}
                          {!isCurrent && (
                            <div className="opacity-0 group-hover:opacity-100 transition ml-auto">
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={() => setPreviewVersion(version)}
                              >
                                Open Version
                              </Button>
                            </div>
                          )}
                        </div>
                      </TimelineContent>
                    </TimelineItem>
                  );
                })}
              </Timeline>
            </div>
          )}
        </div>

        <div className="border-t bg-white p-6 flex items-center justify-between">
          <Button type="button" variant="ghost" onClick={onClose}>
            Close
          </Button>
          {!previewVersion ? (
            <Button type="button" variant="outline">
              + Add to version history
            </Button>
          ) : (
            <LoadingButton
              type="button"
              variant="outline"
              loading={isPendingMutateApply}
              onClick={() => handleApplyVersion(previewVersion.id)}
            >
              Revert to this version
            </LoadingButton>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
