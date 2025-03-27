"use client";

import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  ColumnDef,
} from "@tanstack/react-table";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

// Dummy API call
const fetchRedirects = async () => {
  return [
    {
      id: 1,
      redirect_from: "/articles/1342-forgot-password",
      redirect_to: "/articles/1345-forgot-password",
    },
  ];
};

export function useRedirects() {
  return useQuery({
    queryKey: ["redirects"],
    queryFn: fetchRedirects,
  });
}

export default function RedirectsTable() {
  const { data = [] } = useRedirects();

  const columns = useMemo<ColumnDef<(typeof data)[0]>[]>(
    () => [
      {
        accessorKey: "redirect_from",
        header: () => "Redirect From",
        cell: ({ row }) => (
          <span className="text-sm text-[#18181B]">
            {row.original.redirect_from}
          </span>
        ),
      },
      {
        accessorKey: "redirect_to",
        header: () => "Redirect To",
        cell: ({ row }) => (
          <span className="text-sm text-[#18181B]">
            {row.original.redirect_to}
          </span>
        ),
      },
      {
        id: "actions",
        header: () => null,
        cell: () => (
          <Button
            variant="ghost"
            size="icon"
            className="text-red-600 hover:text-red-700"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        ),
      },
    ],
    [],
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="w-full mt-8 space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-base font-medium text-[#18181B]">
          Redirects ({data.length})
        </p>
        <Button
          variant="destructive"
          size="sm"
          className="text-white bg-[#DC2626]"
        >
          <Trash2 className="w-4 h-4 mr-2" />
          Delete All
        </Button>
      </div>

      <div className="w-full border rounded-md overflow-hidden">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {flexRender(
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
                  <TableCell key={cell.id} className="py-3">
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
