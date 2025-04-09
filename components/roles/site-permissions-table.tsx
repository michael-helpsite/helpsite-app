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

interface SitePermission {
  id: number;
  site_id: number;
  site_title: string;
  can_view: boolean;
  can_edit: boolean;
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
      <Table className="mt-4">
        <TableHeader>
          <TableRow>
            <TableHead>Site</TableHead>
            <TableHead>
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={value.every((site) => site.can_view)}
                  onCheckedChange={(checked) =>
                    toggleAll("can_view", Boolean(checked))
                  }
                />
                View All Articles (Read Only)
              </div>
            </TableHead>
            <TableHead>
              <div className="flex items-center gap-2">
                <Checkbox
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
              <TableCell>{site.site_title}</TableCell>
              <TableCell>
                <Checkbox
                  checked={site.can_view}
                  onCheckedChange={() =>
                    toggleCheckbox(site.site_id, "can_view")
                  }
                  name={`role[site_permissions_attributes][1][${site.site_id}][can_view]`}
                />
              </TableCell>
              <TableCell>
                <Checkbox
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
  );
}
