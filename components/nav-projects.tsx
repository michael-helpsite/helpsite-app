"use client";

import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Image from "next/image";

export function NavProjects({
  projects,
}: {
  projects: {
    title: string;
    url: string;
    icon?: string; // Use image path instead of LucideIcon
  }[];
}) {
  return (
    <SidebarGroup className="p-0">
      <SidebarMenu>
        {projects.map((item) => (
          <SidebarMenuItem key={item.title}>
            <SidebarMenuButton asChild>
              <a href={item.url} target="_blank">
                {item.icon && (
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={20} // Define width
                    height={20} // Define height
                    priority // Load icons faster
                  />
                )}
                <span>{item.title}</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
