"use client";

import { useState } from "react";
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
  site_id: number;
  site_title: string;
  can_view: boolean;
  can_edit: boolean;
}

interface SitePermissionsTableProps {
  initialData?: SitePermission[];
}

export default function SitePermissionsTable({
  initialData,
}: SitePermissionsTableProps) {
  const [data, setData] = useState(initialData);

  const toggleAll = (type: "can_view" | "can_edit", value: boolean) => {
    setData((prev) => prev.map((row) => ({ ...row, [type]: value })));
  };

  const toggleCheckbox = (site_id: number, type: "can_view" | "can_edit") => {
    setData((prev) =>
      prev.map((row) =>
        row.site_id === site_id ? { ...row, [type]: !row[type] } : row,
      ),
    );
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
                  checked={data.every((row) => row.can_view)}
                  onCheckedChange={(checked) =>
                    toggleAll("can_view", !!checked)
                  }
                />
                View All Articles (Read Only)
              </div>
            </TableHead>
            <TableHead>
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={data.every((row) => row.can_edit)}
                  onCheckedChange={(checked) =>
                    toggleAll("can_edit", !!checked)
                  }
                />
                Content Editor
              </div>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((site) => (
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
