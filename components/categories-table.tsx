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
import { ChevronDown, ChevronRight, Pencil, Trash2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Link from "next/link";
import ConfirmDialog from "@/components/confirm-dialog";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { useDeleteCategory } from "@/hooks/categories/useDeleteCategory";
import { ToastAction } from "@/components/ui/toast";
import { renderErrorList } from "@/lib/formatter";

interface Category {
  id: string;
  title: string;
  articles_count: number;
  subcategories_count: number;
  subcategories?: Category[];
}

interface CategoriesTableProps {
  categories: Category[];
  onAddSubcategory?: (parentId: string) => void;
  siteId: any;
}

export function CategoriesTable({
  categories,
  onAddSubcategory,
  siteId,
}: CategoriesTableProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [expanded, setExpanded] = React.useState<ExpandedState>({});
  const { mutate: deleteCategory } = useDeleteCategory(siteId); // ✅ Correct hook

  const handleDeleteCategory = (id: string) => {
    deleteCategory(id, {
      onSuccess: () => {
        toast({
          title: "Category deleted",
          description: "Category was successfully deleted.",
        });
        queryClient.invalidateQueries({
          queryKey: ["categories"],
        });
      },
      onError: (error) => {
        // @ts-ignore
        const { errors } = error?.response?.data;
        toast({
          title: "Something went wrong",
          description:
            Array.isArray(errors) && errors.length > 0
              ? renderErrorList(errors)
              : "Error",
          variant: "destructive",
          action: <ToastAction altText="Try again">Try again</ToastAction>,
        });
      },
    });
  };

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
        cell: ({ row }) => (
          <Button
            variant="ghost"
            size="sm"
            className="cursor-pointer flex items-center gap-1"
            onClick={() => onAddSubcategory?.(row.original.id)} // ✅ Correct way
          >
            <Plus className="w-4 h-4" />
            Add
          </Button>
        ),
      },
      {
        id: "actions",
        header: () => "Actions",
        cell: ({ row }) => (
          <div className="flex gap-2 justify-end">
            <Button asChild variant="outline" size="sm">
              <Link href={`/settings/categories/${row.original.id}/edit`}>
                <Pencil className="w-4 h-4" />
                Edit
              </Link>
            </Button>
            <ConfirmDialog
              title="Delete Category?"
              description={`Are you sure you want to delete "${row.original.title}"? This action cannot be undone.`}
              confirmText="Delete"
              cancelText="Cancel"
              onConfirm={() => handleDeleteCategory(row.original.id)}
              triggerText={
                <Button variant="destructive" size="sm">
                  <Trash2 className="w-4 h-4" />
                  Delete
                </Button>
              }
            />
          </div>
        ),
      },
    ],
    [onAddSubcategory, handleDeleteCategory],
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
