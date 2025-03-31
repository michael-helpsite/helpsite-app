"use client";
import {
  AwaitedReactNode,
  JSXElementConstructor,
  Key,
  ReactElement,
  ReactNode,
  ReactPortal,
  useState,
} from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Check, ChevronsUpDown, Loader2 } from "lucide-react"; // Import the loader icon
import { useSites } from "@/hooks/sites/useSites"; // Import the custom hook

export default function SiteSwitcher() {
  const { data: sites, isLoading, isError } = useSites(); // Fetch sites data
  const [selectedSite, setSelectedSite] = useState(sites?.[0]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center">
        <Loader2 className="animate-spin h-6 w-6 text-muted-foreground" />
      </div> // Show loading spinner
    );
  }

  if (isError) {
    return <div>Error loading sites</div>; // Show error state
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-2 bg-white py-2.5 px-3 rounded-lg border border-transparent shadow-none ring-0 focus:outline-none focus:ring-0">
        <Avatar className="rounded-lg h-8 w-8">
          <AvatarFallback className="rounded-lg bg-[#2563EB]"></AvatarFallback>
        </Avatar>
        <div className="text-start flex flex-col gap-1 leading-none">
          <span className="text-sm leading-none font-semibold truncate max-w-[17ch]">
            {selectedSite?.title || "Select a Site"}
          </span>
        </div>
        <ChevronsUpDown className="ml-6 h-4 w-4 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-52" align="start">
        <DropdownMenuLabel>Sites</DropdownMenuLabel>
        {sites?.map(
          (site: {
            id: Key | null | undefined;
            title:
              | string
              | number
              | bigint
              | boolean
              | ReactElement<any, string | JSXElementConstructor<any>>
              | Iterable<ReactNode>
              | ReactPortal
              | Promise<AwaitedReactNode>
              | null
              | undefined;
          }) => (
            <DropdownMenuItem
              key={site.id}
              onClick={() => setSelectedSite(site)}
            >
              <div className="flex items-center gap-2">
                <Avatar className="rounded-md h-8 w-8">
                  <AvatarFallback className="rounded-lg bg-[#2563EB]"></AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span>{site.title}</span>
                </div>
              </div>
              {selectedSite?.id === site.id && <Check className="ml-auto" />}
            </DropdownMenuItem>
          ),
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
