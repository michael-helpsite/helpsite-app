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

type SitePermission = {
  id: number;
  name: string;
  canView: boolean;
  canEdit: boolean;
};

const initialData: SitePermission[] = [
  { id: 1, name: "Tester 1", canView: true, canEdit: false },
  { id: 2, name: "Demo Site", canView: false, canEdit: true },
];

export default function SitePermissionsTable() {
  const [data, setData] = useState(initialData);

  const toggleAll = (type: "canView" | "canEdit", value: boolean) => {
    setData((prev) => prev.map((row) => ({ ...row, [type]: value })));
  };

  const toggleCheckbox = (id: number, type: "canView" | "canEdit") => {
    setData((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [type]: !row[type] } : row)),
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
                  checked={data.every((row) => row.canView)}
                  onCheckedChange={(checked) => toggleAll("canView", !!checked)}
                />
                View All Articles
              </div>
            </TableHead>
            <TableHead>
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={data.every((row) => row.canEdit)}
                  onCheckedChange={(checked) => toggleAll("canEdit", !!checked)}
                />
                Content Editor
              </div>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((site) => (
            <TableRow key={site.id}>
              <TableCell>{site.name}</TableCell>
              <TableCell>
                <Checkbox
                  checked={site.canView}
                  onCheckedChange={() => toggleCheckbox(site.id, "canView")}
                  name={`role[site_permissions_attributes][1][${site.id}][can_view]`}
                />
              </TableCell>
              <TableCell>
                <Checkbox
                  checked={site.canEdit}
                  onCheckedChange={() => toggleCheckbox(site.id, "canEdit")}
                  name={`role[site_permissions_attributes][1][${site.id}][can_edit]`}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
