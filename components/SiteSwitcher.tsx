"use client";

import {
  Command,
  CommandInput,
  CommandItem,
  CommandList,
  CommandGroup,
  CommandSeparator,
} from "@/components/ui/command";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const dummySites = [
  {
    id: "1",
    name: "Acme Support",
    logo: "/images/logos/acme.svg",
  },
  {
    id: "2",
    name: "Rocket Docs",
    logo: "/images/logos/rocket.svg",
  },
  {
    id: "3",
    name: "Help Guru",
    logo: "/images/logos/help.svg",
  },
];

export default function SiteSwitcher() {
  const router = useRouter();

  const handleSelect = (siteId: string) => {
    router.push(`/sites/${siteId}/articles`);
  };

  return (
    <div className="w-[320px]">
      <Command>
        <CommandInput placeholder="Search sites..." />
        <CommandList>
          <CommandGroup heading="Sites">
            {dummySites.map((site) => (
              <CommandItem
                key={site.id}
                value={site.name}
                onSelect={() => handleSelect(site.id)}
                className="cursor-pointer gap-3"
              >
                <Image
                  src={site.logo}
                  alt={site.name}
                  width={24}
                  height={24}
                  className="rounded-sm"
                />
                <span className="text-sm">{site.name}</span>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandSeparator />

          <div className="p-2">
            <Button
              variant="outline"
              className="w-full flex items-center gap-2 justify-center text-sm"
              onClick={() => router.push("/sites/new")}
            >
              <Plus className="w-4 h-4" />
              Create Site
            </Button>
          </div>
        </CommandList>
      </Command>
    </div>
  );
}
