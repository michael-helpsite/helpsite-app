"use client";

import { useEffect, useMemo, useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Check,
  ChevronsUpDown,
  ExternalLink,
  Loader2,
  ArrowRight,
} from "lucide-react";
import { useSites } from "@/hooks/sites/useSites";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import {
  getActiveSiteCookie,
  setActiveSiteCookie,
} from "@/hooks/useActiveSiteCookie";

export default function SiteSwitcher() {
  const params = useParams();
  const router = useRouter();
  const { data: sites, isLoading, isError } = useSites();
  const [search, setSearch] = useState("");

  const paramSiteId = params?.siteId;
  const fallbackSiteId = useMemo(() => getActiveSiteCookie(), []);
  const resolvedSiteId = paramSiteId ?? fallbackSiteId;

  // Automatically set the cookie if `params.siteId` exists
  useEffect(() => {
    if (paramSiteId) {
      setActiveSiteCookie(paramSiteId.toString());
    }
  }, [paramSiteId]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center">
        <Loader2 className="animate-spin h-6 w-6 text-muted-foreground" />
      </div>
    );
  }

  if (isError) {
    return <div>Error loading sites</div>;
  }

  const selectedSite = sites.find((site: any) => site.id == resolvedSiteId);

  const handleSiteSwitch = (site: any) => {
    router.push(`/sites/${site.id}/articles`);
  };

  const filteredSites = sites.filter((site: any) =>
    site.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="flex gap-4 items-center">
      <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center gap-2 bg-white py-2.5 px-3 rounded-lg border border-transparent shadow-none ring-0 focus:outline-none focus:ring-0">
          <Avatar className="rounded-lg h-8 w-8">
            {selectedSite?.favicon_url ? (
              <Image
                src={selectedSite.favicon_url}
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

        <DropdownMenuContent className="w-60" align="start">
          <div className="px-2 pt-1 pb-2">
            <Input
              placeholder="Search site..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-8"
            />
          </div>

          <DropdownMenuLabel className="text-xs font-medium text-muted-foreground uppercase">
            Sites
          </DropdownMenuLabel>

          <div className="max-h-[360px] overflow-y-auto px-1">
            {filteredSites.length > 0 ? (
              filteredSites.map((site: any) => (
                <DropdownMenuItem
                  key={site.id}
                  onClick={() => handleSiteSwitch(site)}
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
                  {resolvedSiteId == site.id && <Check className="ml-auto" />}
                </DropdownMenuItem>
              ))
            ) : (
              <div className="px-3 py-2 text-sm text-muted-foreground">
                No sites found.
              </div>
            )}
          </div>

          <DropdownMenuSeparator />

          <DropdownMenuItem
            onClick={() => router.push("/settings/sites")}
            className="flex items-center justify-between"
          >
            <span className="text-sm">Manage Sites</span>
            <ArrowRight className="h-4 w-4 text-muted-foreground" />
          </DropdownMenuItem>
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
