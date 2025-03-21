"use client";

import Image from "next/image";
import { Collapsible } from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Link from "next/link";

export function NavMain({
  items,
  siteId,
}: {
  items: {
    title: string;
    url: string;
    icon?: string; // Use image path instead of LucideIcon
    isActive?: boolean;
    items?: {
      title: string;
      url: string;
    }[];
  }[];
  siteId?: any;
}) {
  return (
    <SidebarGroup>
      <SidebarMenu>
        {items.map((item) => (
          <Collapsible
            key={item.title}
            asChild
            defaultOpen={item.isActive}
            className="group/collapsible"
          >
            <SidebarMenuItem>
              <SidebarMenuButton tooltip={item.title} asChild>
                <Link href={`/sites/${siteId}/${item.path}`}>
                  {item.icon && (
                    <Image
                      src={item.icon}
                      alt={item.title}
                      width={20} // Define width
                      height={20} // Define height
                      className="mr-2"
                      priority // Load icons faster
                    />
                  )}
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </Collapsible>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
