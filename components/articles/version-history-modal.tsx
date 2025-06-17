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
import { Loader2Icon, ArrowLeft } from "lucide-react";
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

      queryClient.refetchQueries({
        queryKey: ["article", siteId, articleId],
      });
      queryClient.refetchQueries({
        queryKey: ["articles", siteId],
      });

      onClose(); // Or any other action you want after success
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
      <SheetContent side="right" className="w-full max-w-lg p-0 flex flex-col">
        <SheetHeader className="p-4 border-b flex flex-row items-center">
          {previewVersion && (
            <div className="flex items-center space-x-2">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setPreviewVersion(null)}
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div>
                <p className="text-sm font-medium text-black">
                  {previewVersion.created_at_human}
                </p>
                <p className="text-xs text-gray-500">
                  Saved by {previewVersion.saved_by}
                </p>
              </div>
            </div>
          )}
          <SheetTitle className="text-base">
            {previewVersion ? previewVersion.date : "Drafts & Version History"}
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-auto">
          {isLoading ? (
            <div className="p-6 flex justify-center">
              <Loader2Icon className="animate-spin" />
            </div>
          ) : previewVersion ? (
            <div className="p-6 border-t border-b border-gray-200">
              <h2 className="text-xl font-bold mb-2">{previewVersion.title}</h2>
              <div
                className="text-gray-600 whitespace-pre-wrap leading-relaxed text-sm"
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

        <div className="border-t bg-white p-4 flex items-center justify-between">
          <Button
            type="button"
            variant="ghost"
            className="p-0 h-auto font-normal"
            onClick={onClose}
          >
            Close
          </Button>

          {!previewVersion && (
            <Button type="button" variant="ghost" className="rounded-md">
              + Add to version history
            </Button>
          )}

          {previewVersion && (
            <Button
              type="button"
              variant="ghost"
              className="rounded-md"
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
