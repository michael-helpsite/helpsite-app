"use client";

import React from "react";
import {
  ColumnDef,
  ExpandedState,
  getCoreRowModel,
  getExpandedRowModel,
  useReactTable,
  flexRender,
} from "@tanstack/react-table";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Category {
  id: string;
  title: string;
  articles_count: number;
  subcategories_count: number;
  subcategories?: Category[];
}

interface CategoriesTableProps {
  categories: Category[];
}

export function CategoriesTable({ categories }: CategoriesTableProps) {
  const [expanded, setExpanded] = React.useState<ExpandedState>({});

  const columns = React.useMemo<ColumnDef<Category>[]>(
    () => [
      {
        accessorKey: "title",
        header: () => "Name",
        cell: ({ row, getValue }) => {
          const isExpanded = row.getIsExpanded();
          const canExpand = row.getCanExpand();

          return (
            <div className="flex items-center space-x-2 min-w-[250px]">
              {canExpand ? (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={row.getToggleExpandedHandler()}
                  className="h-6 w-6 p-0"
                >
                  {isExpanded ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </Button>
              ) : (
                <div className="h-6 w-6" />
              )}
              <span>{getValue() as string}</span>
            </div>
          );
        },
      },
      {
        accessorKey: "subcategories_count",
        header: () => "Subcategories",
        cell: ({ row }) => row.original.subcategories_count || 0,
      },
      {
        accessorKey: "articles_count",
        header: () => "Articles",
        cell: ({ row }) => row.original.articles_count || 0,
      },
      {
        id: "subcategory",
        header: () => "Subcategory",
        cell: ({ row }) => (row.depth > 0 ? "Yes" : "No"),
      },
      {
        id: "actions",
        header: () => "Actions",
        cell: ({ row }) => (
          <Button variant="outline" size="sm">
            Edit
          </Button>
        ),
      },
    ],
    [],
  );

  const table = useReactTable({
    data: categories,
    columns,
    state: { expanded },
    onExpandedChange: setExpanded,
    getSubRows: (row) => row.subcategories,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
  });

  return (
    <div className="w-full border rounded-md overflow-hidden">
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
                <TableCell
                  key={cell.id}
                  className="p-2"
                  style={{ paddingLeft: `${row.depth * 1.5}rem` }}
                >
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
