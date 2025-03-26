"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  ColumnDef,
} from "@tanstack/react-table";
import { GripVertical, Pencil, Trash2 } from "lucide-react";
import { useMemo } from "react";

interface Category {
  id: number;
  name: string;
  subcategories: number;
  articles: number;
}

const data: Category[] = [
  { id: 1, name: "Getting Started", subcategories: 3, articles: 10 },
  { id: 2, name: "Account Settings", subcategories: 4, articles: 12 },
];

export default function CategoriesTable() {
  const columns = useMemo<ColumnDef<Category>[]>(
    () => [
      {
        id: "drag",
        header: () => null,
        cell: () => <GripVertical className="w-4 h-4 text-gray-400" />,
      },
      {
        accessorKey: "name",
        header: "Name",
        cell: ({ row }) => (
          <span className="text-sm text-[#18181B] font-medium">
            {row.original.name}
          </span>
        ),
      },
      {
        accessorKey: "subcategories",
        header: "Subcategories",
        cell: ({ row }) => row.original.subcategories,
      },
      {
        accessorKey: "articles",
        header: "Articles",
        cell: ({ row }) => row.original.articles,
      },
      {
        id: "actions",
        header: () => null,
        cell: ({ row }) => (
          <div className="flex gap-2 justify-end">
            <Button variant="ghost" size="sm">
              <Pencil className="w-4 h-4 mr-1" /> Edit
            </Button>
            <Button variant="destructive" size="sm">
              <Trash2 className="w-4 h-4 mr-1" /> Delete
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
    <div className="w-full border rounded-md overflow-hidden">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id} className="text-left">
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
  );
}
