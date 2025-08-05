"use client";

import { useState } from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import SiteSwitcher from "@/components/site-switcher";
import { BellDot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NotificationsSheet } from "@/components/articles/notifications-sheet";

interface HeaderProps {
  children: React.ReactNode;
  className?: string;
}

export default function Header({ children, className }: HeaderProps) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <header
      className={cn(
        "flex h-16 shrink-0 items-center gap-2 border-b w-full transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper",
        className,
      )}
    >
      <div className="flex justify-between w-full px-4">
        <div className="flex items-center gap-2">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          {children}
        </div>
        <div className="flex gap-4 items-center">
          <SiteSwitcher />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setNotificationsOpen(true)}
          >
            <BellDot className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <NotificationsSheet
        open={notificationsOpen}
        onOpenChange={setNotificationsOpen}
      />
    </header>
  );
}
