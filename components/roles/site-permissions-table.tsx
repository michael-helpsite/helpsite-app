"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import Image from "next/image";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Link from "next/link";

interface SitePermission {
  id: number;
  site_id: number;
  site_title: string;
  can_view: boolean;
  can_edit: boolean;
  public_url: string;
}

interface SitePermissionsTableProps {
  value: SitePermission[];
  onChange: (data: SitePermission[]) => void;
}

export default function SitePermissionsTable({
  value,
  onChange,
}: SitePermissionsTableProps) {
  const toggleAll = (type: "can_view" | "can_edit", checked: boolean) => {
    const updated = value.map((site) => ({
      ...site,
      [type]: checked,
    }));
    onChange(updated);
  };

  const toggleCheckbox = (site_id: number, type: "can_view" | "can_edit") => {
    const updated = value.map((site) =>
      site.site_id === site_id ? { ...site, [type]: !site[type] } : site,
    );
    onChange(updated);
  };

  return (
    <div className="w-full border rounded-md overflow-hidden">
      <div className="w-full overflow-x-auto">
        <Table className="min-w-[700px] mt-4">
          {" "}
          {/* Adjust min-width as needed */}
          <TableHeader>
            <TableRow>
              <TableHead>Site</TableHead>
              <TableHead>
                <div className="flex flex-col gap-1 mb-2 min-w-[250px]">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      className="rounded-[2px] data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600 dark:text-foreground border-blue-600"
                      checked={value.every((site) => site.can_view)}
                      onCheckedChange={(checked) =>
                        toggleAll("can_view", Boolean(checked))
                      }
                    />
                    <div>
                      <p className="flex items-center gap-1">
                        View All Articles
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span className="cursor-pointer">
                                <Image
                                  src="/images/icons/question.svg"
                                  alt="HelpSite Help Icon"
                                  width={16}
                                  height={16}
                                />
                              </span>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-xs text-xs">
                              <p>
                                If checked, users with this role will be able to
                                view a given site and <em>all</em> its articles,
                                including articles set to "Internal" visibility.
                              </p>
                              <br />
                              <p>
                                If unchecked, users of this role <em>may</em>{" "}
                                still be able to view a given site (e.g.{" "}
                                <em>if</em> the site is configured as publicly
                                accessible), but they won't be able to see its
                                "Internal" articles.
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </p>
                      <p className="text-xs text-muted-foreground font-normal leading-4">
                        (Read Only)
                      </p>
                    </div>
                  </div>
                </div>
              </TableHead>
              <TableHead>
                <div className="flex items-center gap-2 min-w-[150px]">
                  <Checkbox
                    className="rounded-[2px] data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600 dark:text-foreground border-blue-600"
                    checked={value.every((site) => site.can_edit)}
                    onCheckedChange={(checked) =>
                      toggleAll("can_edit", Boolean(checked))
                    }
                  />
                  Content Editor
                </div>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {value.map((site) => (
              <TableRow key={site.site_id}>
                <TableCell className="flex flex-wrap items-center gap-1 min-w-[200px]">
                  <Link
                    href={`/sites/${site.site_id}/articles`}
                    className="text-blue-600 hover:underline"
                  >
                    {site.site_title}
                  </Link>
                  <span>-</span>
                  <a
                    href={site.public_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:underline"
                  >
                    View
                  </a>
                </TableCell>
                <TableCell className="min-w-[150px]">
                  <Checkbox
                    className="rounded-[2px] data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600 dark:text-foreground border-blue-600"
                    checked={site.can_view}
                    onCheckedChange={() =>
                      toggleCheckbox(site.site_id, "can_view")
                    }
                    name={`role[site_permissions_attributes][1][${site.site_id}][can_view]`}
                  />
                </TableCell>
                <TableCell className="min-w-[150px]">
                  <Checkbox
                    className="rounded-[2px] data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600 dark:text-foreground border-blue-600"
                    checked={site.can_edit}
                    onCheckedChange={() =>
                      toggleCheckbox(site.site_id, "can_edit")
                    }
                    name={`role[site_permissions_attributes][1][${site.site_id}][can_edit]`}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
