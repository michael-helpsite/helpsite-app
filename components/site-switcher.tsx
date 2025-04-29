"use client";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Check, ChevronsUpDown, ExternalLink, Loader2 } from "lucide-react";
import { useSites } from "@/hooks/sites/useSites";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";

export default function SiteSwitcher() {
  const { siteId } = useParams();
  const router = useRouter();
  const { data: sites, isLoading, isError } = useSites();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center">
        <Loader2 className="animate-spin h-6 w-6 text-muted-foreground" />
      </div>
    );
  }

  if (isError) {
    return <div>Error loading sites</div>; // Show error state
  }

  const selectedSite = sites.find((site: any) => site.id == siteId);

  return (
    <div className="flex gap-4 items-center">
      <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center gap-2 bg-white py-2.5 px-3 rounded-lg border border-transparent shadow-none ring-0 focus:outline-none focus:ring-0">
          <Avatar className="rounded-lg h-8 w-8">
            {selectedSite?.favicon_url ? (
              <Image
                src={selectedSite?.favicon_url}
                alt="Favicon"
                width={32}
                height={32}
                className="rounded-md object-cover h-8 w-8"
              />
            ) : (
              <AvatarFallback className="rounded-lg bg-[#2563EB]" />
            )}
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
          {sites?.map((site: any) => {
            return (
              <DropdownMenuItem
                key={site.id}
                onClick={() => {
                  router.push(`/sites/${site.id}/articles`);
                }}
              >
                <div className="flex items-center gap-2">
                  <Avatar className="rounded-md h-8 w-8">
                    {site.favicon_url ? (
                      <Image
                        src={site.favicon_url}
                        alt="Favicon"
                        width={32}
                        height={32}
                        className="rounded-md object-cover h-8 w-8"
                      />
                    ) : (
                      <AvatarFallback className="rounded-lg bg-[#2563EB]" />
                    )}
                  </Avatar>
                  <div className="flex flex-col">
                    <span>{site.title}</span>
                  </div>
                </div>
                {siteId == site.id && <Check className="ml-auto" />}
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>
      {selectedSite && (
        <a
          href={selectedSite.public_url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <ExternalLink size={16} />
        </a>
      )}
    </div>
  );
}
