"use client";

import { useState } from "react";
import { ChevronRight, type LucideIcon } from "lucide-react";
import {
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

interface NavItemProps {
  title: string;
  url: string;
  icon?: LucideIcon;
  isActive?: boolean;
  items?: { title: string; url: string }[];
}

export function NavItem({
  title,
  url,
  icon: Icon,
  isActive,
  items,
}: NavItemProps) {
  const [isOpen, setIsOpen] = useState(isActive || false);

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        tooltip={title}
        onClick={() => setIsOpen(!isOpen)}
        isActive={isOpen}
      >
        {Icon && <Icon className="h-5 w-5 mr-2" />}
        <span>{title}</span>
        {items && (
          <ChevronRight
            className={`ml-auto transition-transform duration-200 ${
              isOpen ? "rotate-90" : ""
            }`}
          />
        )}
      </SidebarMenuButton>
      {items && isOpen && (
        <SidebarMenuSub>
          {items.map((subItem) => (
            <SidebarMenuSubItem key={subItem.title}>
              <SidebarMenuSubButton asChild>
                <a href={subItem.url}>{subItem.title}</a>
              </SidebarMenuSubButton>
            </SidebarMenuSubItem>
          ))}
        </SidebarMenuSub>
      )}
    </SidebarMenuItem>
  );
}
