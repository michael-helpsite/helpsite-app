"use client";

import React, { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import useSupabaseBrowser from "@/utils/supabase-browser";
import { useSession } from "next-auth/react";
import { useNotifications } from "@/hooks/notifications/useNotifications";
import { useToast } from "@/hooks/use-toast";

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
  const router = useRouter();
  const { siteId } = useParams();
  const { toast } = useToast();
  const { data: session, status } = useSession();

  const user = {
    // @ts-ignore
    id: status === "authenticated" ? session?.user_id : "",
  };

  const { data: notifications = [], refetch } = useNotifications(
    supabase,
    user.id,
  );

  const handleMarkAsRead = async (noteId: number) => {
    const { error } = await supabase
      .from("user_notifications")
      .update({ read: true })
      .eq("id", noteId);

    if (error) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } else {
      refetch();
    }
  };

  const handleDelete = async (noteId: number) => {
    const { error } = await supabase
      .from("user_notifications")
      .delete()
      .eq("id", noteId);

    if (error) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } else {
      refetch();
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        className="w-full h-screen font-sans leading-5 p-0 max-w-none sm:w-[384px] sm:h-full sm:max-w-md flex flex-col"
        side="right"
      >
        {/* Header */}
        <div className="border-b border-gray-200 w-full pb-2 mb-2 mt-7">
          <SheetHeader className="px-4">
            <SheetTitle className="text-[16px] font-semibold leading-5 mb-4">
              Notifications
            </SheetTitle>
          </SheetHeader>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto pb-4">
          {notifications.map((note: any) => {
            const isExpanded = expandedId === note.id;
            const authorName = note?.metadata?.author?.name ?? "System";
            const avatarInitial = authorName.charAt(0);
            const description = note.content?.description ?? "";
            const shortText = description.slice(0, 110);
            const showMore = description.length > 110;

            const navigateToArticle = () => {
              if (note.metadata?.article_id) {
                router.push(
                  `/sites/${siteId}/articles/${note.metadata.article_id}/edit`,
                );
              }
            };

            return (
              <div
                key={note.id}
                className={`relative w-full group transition-colors ${
                  isExpanded ? "bg-gray-100" : "hover:bg-gray-100"
                }`}
              >
                <div className="px-4 pt-3 pb-2">
                  {/* Header Row */}
                  <div className="flex justify-between items-start mb-1">
                    <div className="flex gap-2 items-start">
                      <div className="relative w-6 h-6">
                        <Avatar className="w-6 h-6">
                          <AvatarFallback>{avatarInitial}</AvatarFallback>
                        </Avatar>
                        {!note.read && (
                          <span className="absolute -top-0.5 -right-0.5 block h-2.5 w-2.5 rounded-full bg-red-600 border-2 border-white" />
                        )}
                      </div>
                      <span className="text-sm italic text-gray-500 font-normal">
                        Article Request
                      </span>
                    </div>

                    <div className="flex gap-1 items-center">
                      <span className="text-sm italic text-gray-500">
                        {note.created_at ? formatDate(note.created_at) : ""}
                      </span>

                      {/* ✅ Now shows on hover via group-hover */}
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white rounded-md p-1 ml-2">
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
                                  handleDelete(note.id);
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

                  {/* Content Block */}
                  <div className="ml-8 pl-1">
                    {note.metadata?.article_title && (
                      <div className="flex items-center gap-1 text-sm text-muted-foreground mb-1 italic">
                        <FileText className="w-4 h-4" />
                        <span
                          className="text-sm cursor-pointer hover:text-black"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigateToArticle();
                          }}
                        >
                          {note.metadata.article_title}
                        </span>
                      </div>
                    )}

                    <div className="text-[15px] text-black italic font-semibold leading-snug mb-1">
                      {note.metadata?.article_title ??
                        note.content?.main_request ??
                        "(No title)"}
                    </div>

                    <div className="text-[15px] text-black italic whitespace-pre-wrap leading-snug mb-1">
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

                    <div className="text-sm italic text-gray-500 font-light">
                      {authorName}
                    </div>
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
