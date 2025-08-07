"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useNotifications } from "@/hooks/notifications/useNotifications";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import useSupabaseBrowser from "@/utils/supabase-browser";
import { useSession } from "next-auth/react";
import { useParams, useRouter } from "next/navigation";

type NotificationsSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function NotificationsSheet({
  open,
  onOpenChange,
}: NotificationsSheetProps) {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const supabase = useSupabaseBrowser();
  const { siteId } = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const { data: session, status } = useSession();

  const user = {
    // @ts-ignore
    id: status === "authenticated" ? session?.user_id : "",
  };

  const {
    data: notifications = [],
    isLoading,
    error,
    refetch,
  } = useNotifications(supabase, user.id);

  const handleMarkAsRead = async (noteId: number) => {
    try {
      const { error } = await supabase
        .from("user_notifications")
        .update({ read: true })
        .eq("id", noteId);
      if (error) throw error;
      refetch();
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message || "Failed to update.",
        variant: "destructive",
      });
    }
  };

  const handleDeleteNotification = async (noteId: number) => {
    try {
      const { error } = await supabase
        .from("user_notifications")
        .delete()
        .eq("id", noteId);
      if (error) throw error;
      refetch();
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message || "Failed to delete.",
        variant: "destructive",
      });
    }
  };

  const formatDate = (isoDate: string) => {
    const date = new Date(isoDate);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        className="w-full h-screen font-sans leading-5 p-0 max-w-none sm:w-[384px] sm:h-full sm:max-w-md"
        side="right"
      >
        <div className="border-b border-gray-200 w-full pb-2 mb-2 mt-7">
          <SheetHeader className="px-4">
            <SheetTitle className="text-[16px] font-semibold leading-5 mb-4">
              Notifications
            </SheetTitle>
          </SheetHeader>
        </div>

        <div className="mt-2 overflow-y-auto max-h-[100vh] flex flex-col gap-4 px-4">
          {isLoading && <div className="text-sm text-gray-500">Loading...</div>}
          {error && (
            <div className="text-sm text-red-500">
              Error loading notifications.
            </div>
          )}
          {!isLoading && notifications.length === 0 && (
            <div className="text-sm text-gray-500">No notifications found.</div>
          )}

          {notifications.map((note: any) => {
            const isExpanded = expandedId === note.id;
            const description = note.content?.description ?? "";
            const shortText = description.slice(0, 110);
            const showMore = description.length > 110;
            const authorName = note?.metadata?.author?.name ?? "System";

            return (
              <div
                key={note.id}
                className={`relative p-3 rounded cursor-pointer group hover:bg-gray-100`}
              >
                <div
                  className="flex justify-between items-start mb-1"
                  onClick={() =>
                    router.push(
                      `/sites/${siteId}/articles/${note.metadata.article_id}/edit`,
                    )
                  }
                >
                  <div className="flex gap-2 items-start">
                    <div className="relative w-6 h-6">
                      <Avatar className="w-6 h-6">
                        <AvatarFallback>{authorName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      {!note.read && (
                        <span className="absolute -top-0.5 -right-0.5 block h-2.5 w-2.5 rounded-full bg-red-600 border-2 border-white" />
                      )}
                    </div>
                    <div>
                      <span className="text-xs text-gray-500 font-medium">
                        {note.metadata?.type === "article_request"
                          ? "Article Request"
                          : "Notification"}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-1 items-center">
                    <span className="text-xs text-gray-500">
                      {note.created_at ? formatDate(note.created_at) : ""}
                    </span>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              size="icon"
                              variant="ghost"
                              className="h-5 w-5"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleMarkAsRead(note.id);
                              }}
                            >
                              <Image
                                src="/images/icons/check-circle-green.svg"
                                alt="Mark as read"
                                width={94}
                                height={24}
                              />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Mark as read</TooltipContent>
                        </Tooltip>
                      </TooltipProvider>

                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              size="icon"
                              variant="ghost"
                              className="h-5 w-5"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteNotification(note.id);
                              }}
                            >
                              <Image
                                src="/images/icons/box-green.svg"
                                alt="Delete"
                                width={94}
                                height={24}
                              />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Delete</TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="ml-6 pl-1">
                  <div className="text-sm text-[#71717A] leading-5 font-semibold mb-1">
                    {note.metadata?.article_title ?? "(No title)"}
                  </div>

                  <div className="text-sm text-black leading-5 font-semibold mb-1">
                    {note.content?.main_request ?? "(No title)"}
                  </div>

                  <div className="text-sm text-black whitespace-pre-wrap leading-5 mb-1">
                    {isExpanded ? (
                      <>
                        {description}
                        {showMore && (
                          <button
                            className="ml-1 text-xs text-muted-foreground underline"
                            onClick={(e) => {
                              e.stopPropagation();
                              setExpandedId(null);
                            }}
                          >
                            less
                          </button>
                        )}
                      </>
                    ) : (
                      <>
                        {shortText}
                        {showMore && (
                          <button
                            className="ml-1 text-xs text-muted-foreground underline"
                            onClick={(e) => {
                              e.stopPropagation();
                              setExpandedId(note.id);
                            }}
                          >
                            ...more
                          </button>
                        )}
                      </>
                    )}
                  </div>

                  <div className="text-[11px] text-gray-500 font-light">
                    {authorName}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </SheetContent>
    </Sheet>
  );
}
