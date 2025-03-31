import * as React from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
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

const columnHelper = createColumnHelper<ApiKey>();

const columns = [
  columnHelper.accessor("token_mask", {
    header: () => "API Key",
    cell: (info) => <span className="text-sm">{info.getValue()}</span>,
  }),
  columnHelper.accessor("created_by", {
    header: () => "Created By",
    cell: (info) => <span className="text-sm">{info.getValue()}</span>,
  }),
  columnHelper.display({
    id: "actions",
    header: () => "",
    cell: () => (
      <Button
        variant="outline"
        className="border border-destructive text-destructive hover:bg-destructive/10"
        size="sm"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    ),
  }),
];

interface ApiKeysTableProps {
  apiKeys: ApiKey[];
}

export default function ApiKeysTable({ apiKeys }: ApiKeysTableProps) {
  const table = useReactTable({
    data: apiKeys,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-[#18181B] text-base leading-none font-medium">
          API Keys
        </h2>
      </div>

      <div className="border border-[color:var(--HelpSite-border,#E4E4E7)] rounded-md">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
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
              <TableRow key={row.id}>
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
