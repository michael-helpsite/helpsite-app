"use client";

import { useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  ColumnDef,
} from "@tanstack/react-table";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
  TableHead,
  TableHeader,
} from "@/components/ui/table";

const data = [
  {
    id: 1,
    name: "custom testR",
  },
];

export default function RolesPage() {
  const columns = useMemo<ColumnDef<(typeof data)[0]>[]>(
    () => [
      {
        accessorKey: "name",
        cell: ({ row }) => (
          <span className="text-sm font-medium text-[#18181B]">
            {row.original.name}
          </span>
        ),
      },
      {
        id: "actions",
        cell: ({ row }) => (
          <div className="flex space-x-2">
            <Button variant="ghost" size="sm">
              <Pencil className="w-4 h-4" />
              Edit
            </Button>
            <Button
              variant="destructive"
              size="sm"
              className="text-white bg-[#DC2626]"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </Button>
          </div>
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
    <div className="max-w-3xl p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-medium text-[#18181B]">Manage Roles</h1>
          <p className="text-sm text-blue-600">
            Create and manage custom roles to assign user permissions on a
            per-site basis. Learn more.
          </p>
        </div>
      </div>

      <Button className="bg-[#3B82F6] text-white">
        <Plus className="w-4 h-4 mr-2" /> New Role
      </Button>

      <hr className="border-t border-gray-200" />

      <div className="w-full border rounded-md overflow-hidden">
        <Table>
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
