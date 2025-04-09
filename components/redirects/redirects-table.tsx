import * as React from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Trash2 } from "lucide-react";

const columns = [
  {
    accessorKey: "from", // Key for data field
    header: "Redirect From", // Column header
    cell: ({ row }: any) => (
      <span className="text-sm text-[#18181B] font-medium">
        {row.original.from}
      </span> // Render cell content
    ),
  },
  {
    accessorKey: "to", // Key for data field
    header: "Redirect To", // Column header
    cell: ({ row }: any) => (
      <span className="text-sm text-[#18181B] font-medium">
        {row.original.to}
      </span> // Render cell content
    ),
  },
  {
    id: "actions", // Unique ID for actions column
    header: "", // No header for actions
    cell: () => (
      <Button
        variant="outline"
        className="border border-destructive text-destructive hover:bg-destructive/10"
        size="sm"
      >
        <Trash2 className="h-4 w-4" />
      </Button> // Render action button (trash icon)
    ),
  },
];

interface RedirectsTableProps {
  redirects?: any[];
}

export default function RedirectsTable({ redirects }: RedirectsTableProps) {
  const [data] = React.useState(() => redirects || []);

  const table = useReactTable({
    data,
    columns, // Use columns directly here
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-[#18181B] text-base leading-none font-medium">
          Redirects ({data.length})
        </h2>
        <Button
          variant="outline"
          className="border border-destructive text-destructive hover:bg-destructive/10 text-sm font-medium rounded-md"
        >
          <Trash2 className="h-4 w-4 mr-2" /> Delete All
        </Button>
      </div>

      <div className="border border-[color:var(--HelpSite-border,#E4E4E7)] rounded-md">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow
                key={headerGroup.id}
                className="border-b border-[color:var(--HelpSite-border,#E4E4E7)]"
              >
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                className="border-b border-[color:var(--HelpSite-border,#E4E4E7)]"
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
