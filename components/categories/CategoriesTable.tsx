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
import { GripVertical, Pencil, Trash2 } from "lucide-react";
import { useMemo } from "react";
import {
  ColumnDef,
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";

interface Category {
  children_count: number;
  articles_count: number;
  title: any;
  id: number;
  name: string;
  subcategories: number;
  articles: number;
}

interface CategoriesTableProps {
  categories: Category[];
}

export default function CategoriesTable({ categories }: CategoriesTableProps) {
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
            {row.original.title}
          </span>
        ),
      },
      {
        accessorKey: "subcategories",
        header: "Subcategories",
        cell: ({ row }) => row.original.children_count,
      },
      {
        accessorKey: "articles",
        header: "Articles",
        cell: ({ row }) => row.original.articles_count,
      },
      {
        id: "actions",
        header: () => null,
        cell: ({}) => (
          <div className="flex gap-2 justify-end">
            <Button variant="outline" size="sm">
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
    data: categories, // Use the passed categories data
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
