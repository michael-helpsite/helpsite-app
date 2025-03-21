"use client";

import * as React from "react";
import { AudioWaveform, Command, GalleryVerticalEnd } from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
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

// Sample Data with Image Icons
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
      name: "Company Name",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Analytics",
      url: "#",
      icon: "/images/icons/chart-pie.svg",
      isActive: true,
    },
    {
      title: "Articles",
      url: "#",
      icon: "/images/icons/book-open.svg",
    },
    {
      title: "Categories",
      url: "#",
      icon: "/images/icons/folder-open.svg",
    },
  ],
  projects: [
    {
      title: "Support",
      url: "#",
      icon: "/images/icons/lifebuoy.svg",
    },
    {
      title: "Notifications",
      url: "#",
      icon: "/images/icons/bell.svg",
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {

  return (
    <Sidebar collapsible="icon" {...props} className="w-[256px]">
      <SidebarHeader className="border-b w-full h-16">
        <SidebarGroup>
          <SidebarMenu className="flex justify-center items-center">
            <SidebarMenuItem key={"Logo"}>
              <SidebarMenuButton asChild>
                <a href={"Logo"}>
                  <Image
                    src={"/images/logos/logo.svg"}
                    alt={"Logo"}
                    width={24}
                    height={24}
                    priority
                  />
                  <span className="font-public-sans">HelpSite</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarHeader>
      <SidebarContent>
        <TeamSwitcher teams={data.teams} />
        <NavMain items={data.navMain} />
        <SidebarGroup>
          <SidebarGroupLabel>Company</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem key={"Settings"}>
              <SidebarMenuButton asChild>
                <a href={"settings"}>
                  <Image
                    src={"/images/icons/gear.svg"}
                    alt={"settings"}
                    width={20} // Define width
                    height={20} // Define height
                    className="mr-2"
                    priority // Load icons faster
                  />
                  <span>Settings</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <NavProjects projects={data.projects} />
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
