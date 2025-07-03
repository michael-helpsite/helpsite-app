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
import { useArticleVersions } from "@/hooks/articles/useArticleVersions";
import { useApplyArticleVersion } from "@/hooks/articles/useApplyArticleVersion";
import { Loader2Icon, ArrowLeft, X } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { renderErrorList } from "@/lib/formatter";
import { ToastAction } from "@/components/ui/toast";

export function VersionHistorySheet({
  open,
  onClose,
  siteId,
  articleId,
}: {
  open: boolean;
  onClose: () => void;
  siteId: string | number | any;
  articleId: string | number;
}) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [previewVersion, setPreviewVersion] = useState<any | null>(null);
  const { data: versions = [], isLoading } = useArticleVersions(
    siteId,
    articleId,
  );
  const { mutate: mutateApplyArticleVersion } = useApplyArticleVersion(
    siteId,
    articleId,
  );

  async function handleApplyVersion(versionId: string | number) {
    try {
      mutateApplyArticleVersion(versionId);
      toast({
        title: "Version applied",
        description: "The version was successfully applied to the article.",
      });
      queryClient.refetchQueries({ queryKey: ["article", siteId, articleId] });
      queryClient.refetchQueries({ queryKey: ["articles", siteId] });
      onClose();
    } catch (error: any) {
      const errors = error?.response?.data?.errors;
      toast({
        title: "Something went wrong",
        description: renderErrorList(errors),
        variant: "destructive",
        action: <ToastAction altText="Try again">Try again</ToastAction>,
      });
    }
  }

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
                {/* 34px aligns with the arrow + gap visually */}
                Saved by {previewVersion.saved_by}
              </p>
            </div>
          ) : (
            <div className="flex items-center justify-between w-full">
              <SheetTitle className="text-base text-[18px]">
                Drafts & Version History
              </SheetTitle>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={onClose}
                aria-label="Close"
              >
                <X className="w-8 h-8 sm:w-5 sm:h-5 text-black hover:text-black transition-colors" />
              </Button>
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
                className="text-gray-500 whitespace-pre-wrap leading-relaxed text-[14px] font-[400px]"
                dangerouslySetInnerHTML={{ __html: previewVersion.text }}
              />
            </div>
          ) : (
            <div className="p-4 space-y-4">
              {versions.map((version: any) => (
                <div
                  key={version.id}
                  className={`relative flex items-center p-2 rounded-lg group ${
                    version.isCurrent ? "bg-blue-50" : "hover:bg-gray-100"
                  }`}
                >
                  <div className="relative z-10">
                    <Avatar className="w-10 h-10">
                      {version.avatar ? (
                        <AvatarImage
                          src={version.avatar}
                          alt={version.saved_by}
                        />
                      ) : (
                        <AvatarFallback>
                          {version.saved_by.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      )}
                    </Avatar>
                  </div>
                  <div className="ml-4 flex-1">
                    <p className="text-sm font-medium">
                      {version.created_at_human}
                    </p>
                    <p className="text-sm text-gray-500">{version.saved_by}</p>
                    {version.isCurrent && (
                      <span className="text-xs text-blue-600 font-semibold">
                        Current Version
                      </span>
                    )}
                  </div>
                  {!version.isCurrent && (
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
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
              ))}
            </div>
          )}
        </div>

        <div className="border-t bg-white p-6 flex items-center justify-between">
          <Button
            type="button"
            variant="ghost"
            className="p-2 h-auto font-normal focus-visible:ring-0 focus:ring-0 focus:outline-none focus-visible:outline-none"
            onClick={onClose}
          >
            Close
          </Button>
          {!previewVersion ? (
            <Button type="button" variant="outline" className="rounded-lg">
              + Add to version history
            </Button>
          ) : (
            <Button
              type="button"
              variant="outline"
              className="rounded-md text-[14px]"
              onClick={() => handleApplyVersion(previewVersion.id)}
            >
              Revert to this version
            </Button>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
