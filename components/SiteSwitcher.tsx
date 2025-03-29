"use client";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Check, ChevronsUpDown } from "lucide-react";
import { useState } from "react";

const sites = [
  {
    id: 1,
    name: "Site 1",
    createdBy: "abc@example.com",
  },
  {
    id: 2,
    name: "Site 2",
    createdBy: "def@example.com",
  },
  {
    id: 3,
    name: "Site 3",
    createdBy: "ghi@example.com",
  },
];

export default function SiteSwitcher() {
  const [selectedSite, setSelectedSite] = useState(sites[0]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-2 bg-accent py-2.5 px-3 rounded-lg">
        <Avatar className="rounded-lg h-8 w-8">
          <AvatarFallback className="rounded-lg bg-primary text-primary-foreground">
            {selectedSite.name[0]}
          </AvatarFallback>
        </Avatar>
        <div className="text-start flex flex-col gap-1 leading-none">
          <span className="text-sm leading-none font-semibold truncate max-w-[17ch]">
            {selectedSite.name}
          </span>
        </div>
        <ChevronsUpDown className="ml-6 h-4 w-4 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-52" align="start">
        <DropdownMenuLabel>Sites</DropdownMenuLabel>
        {sites.map((site) => (
          <DropdownMenuItem key={site.id} onClick={() => setSelectedSite(site)}>
            <div className="flex items-center gap-2">
              <Avatar className="rounded-md h-8 w-8">
                <AvatarFallback className="rounded-md bg-primary/10 text-foreground">
                  {site.name[0]}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span>{site.name}</span>
              </div>
            </div>
            {selectedSite.id === site.id && <Check className="ml-auto" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
