"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CheckCircle, Trash2 } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useNotifications } from "@/hooks/notifications/useNotifications";
import Image from "next/image";

type NotificationsSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function NotificationsSheet({
  open,
  onOpenChange,
}: NotificationsSheetProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const { data: notifications = [], isLoading, error } = useNotifications();

  const formatDate = (isoDate: string) => {
    const date = new Date(isoDate);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        className="font-sans leading-5 p-0 w-screen h-screen max-w-none sm:w-[400px] sm:h-auto sm:max-w-md"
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
            return (
              <div
                key={note.id}
                className="relative p-3 rounded cursor-pointer group hover:bg-gray-100"
                onClick={() => setExpandedId(isExpanded ? null : note.id)}
              >
                <div className="flex justify-between items-start mb-1">
                  <div className="flex gap-2 items-start">
                    <Avatar className="w-6 h-6">
                      {note.author_avatar ? (
                        <AvatarImage
                          src={note.author_avatar}
                          alt={note.author}
                        />
                      ) : (
                        <AvatarFallback>
                          {note.author?.charAt(0)}
                        </AvatarFallback>
                      )}
                    </Avatar>
                    <div>
                      <span className="text-xs text-gray-500 font-medium">
                        Article Request
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-1 items-center">
                    <div></div>
                    <div>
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
                              >
                                <Image
                                  src="/images/icons/check-circle-green.svg"
                                  alt="Logo"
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
                              >
                                <Image
                                  src="/images/icons/box-green.svg"
                                  alt="Logo"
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
                </div>

                <div className="ml-6 pl-1">
                  <div className="text-sm text-black leading-5 font-semibold mb-1">
                    {note.notifiable.main_request}
                  </div>

                  <div className="text-sm text-black whitespace-pre-wrap leading-5 mb-1">
                    {isExpanded
                      ? note.notifiable.description
                      : `${note.notifiable.description.slice(0, 100)}${
                          note.notifiable.description.length > 100 ? "..." : ""
                        }`}
                  </div>

                  <div className="text-[11px] text-gray-500 font-light">
                    {note.author}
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
