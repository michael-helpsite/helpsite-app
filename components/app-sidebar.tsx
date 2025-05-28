"use client";

import * as React from "react";
import { GalleryVerticalEnd, Loader2Icon } from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import Image from "next/image";
import { useSession } from "next-auth/react";
import Link from "next/link";

// Sample Data with Image Icons
const data = {
  teams: [
    {
      name: "Company Name",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
  ],
  navMain: [
    {
      title: "Articles",
      path: "articles",
      icon: "/images/icons/book-open.svg",
    },
    {
      title: "Categories",
      path: "categories",
      icon: "/images/icons/folder-open.svg",
    },
  ],
  projects: [
    {
      title: "Support",
      url: "https://help.helpsite.com/",
      icon: "/images/icons/lifebuoy.svg",
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { data: session, status } = useSession();
  // @ts-ignore
  const siteId = status == "authenticated" ? session?.site_id : 0;

  return (
    <Sidebar collapsible="icon" {...props} className="w-[256px]">
      <SidebarHeader className="border-b w-full h-16">
        <SidebarGroup>
          <SidebarMenu className="flex justify-center items-center">
            <SidebarMenuItem key={"Logo"}>
              <SidebarMenuButton>
                <Image
                  src={"/images/logos/logo.svg"}
                  alt={"Logo"}
                  width={24}
                  height={24}
                  priority
                />
                <span className="font-public-sans">HelpSite</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarHeader>
      <SidebarContent>
        <NavMain
          // @ts-ignore
          items={data.navMain}
          siteId={siteId}
        />
        <SidebarGroup>
          <SidebarGroupLabel>Company</SidebarGroupLabel>
          {siteId == 0 ? (
            <Loader2Icon className="animate-spin" />
          ) : (
            <SidebarMenu>
              <SidebarMenuItem key={"Settings"}>
                <SidebarMenuButton asChild>
                  <Link
                    href={`/sites/${siteId}/edit`}
                    className="flex items-center"
                  >
                    <Image
                      src={"/images/icons/gear.svg"}
                      alt={"settings"}
                      width={20} // Define width
                      height={20} // Define height
                      className="mr-2"
                      priority // Load icons faster
                    />
                    <span>Settings</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          )}
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <NavProjects projects={data.projects} />
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
