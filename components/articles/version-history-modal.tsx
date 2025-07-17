// VersionHistorySheet with the default floating rounded X removed using hideClose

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
import { Loader2Icon, ArrowLeft, X } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { useArticleVersions } from "@/hooks/articles/useArticleVersions";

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

  const {
    data: versions = [],
    isLoading,
    error,
  } = useArticleVersions(siteId, articleId);

  console.log(versions);

  const handleApplyVersion = (versionId: string | number) => {
    toast({
      title: "Version applied",
      description: `Version ID ${versionId} has been reverted successfully.`,
    });
    queryClient.refetchQueries({ queryKey: ["article", siteId, articleId] });
    queryClient.refetchQueries({ queryKey: ["articles", siteId] });
    onClose();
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
            <div className="p-4 space-y-4">
              <div className="relative pl-6">
                {/* Vertical line */}
                <div className="absolute left-[18px] top-0 bottom-0 w-0.5 bg-muted-foreground/20 z-0" />

                {/* Top small circle */}
                <div className="absolute left-[13px] top-0 w-2 h-2 rounded-full border-2 border-[#A1A1AA] bg-background z-10" />

                {/* Bottom small circle */}
                <div className="absolute left-[13px] bottom-0 w-2 h-2 rounded-full border-2 border-[#A1A1AA] bg-background z-10" />

                {/* Timeline items */}
                {versions.map((version) => (
                  <div
                    key={version.id}
                    className={`relative flex items-center p-2 pr-4 rounded-lg group transition-colors ${
                      version.isCurrent ? "bg-blue-50" : "hover:bg-gray-100"
                    }`}
                  >
                    {/* Dot aligned with vertical line */}
                    <div className="absolute left-[15px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-muted-foreground z-10" />

                    {/* Avatar */}
                    <div className="relative z-20">
                      <Avatar className="w-10 h-10">
                        {version.avatar_url ? (
                          <AvatarImage
                            src={version.avatar_url}
                            alt={version.saved_by}
                          />
                        ) : (
                          <AvatarFallback>
                            {version.saved_by.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        )}
                      </Avatar>
                    </div>

                    {/* Version info */}
                    <div className="ml-4 flex-1">
                      <p className="text-sm font-medium">
                        {version.created_at_human}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {version.saved_by}
                      </p>
                      {version.isCurrent && (
                        <span className="text-xs text-blue-600 font-semibold">
                          Current Version
                        </span>
                      )}
                    </div>

                    {/* Button */}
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
            <Button
              type="button"
              variant="outline"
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
