"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  ColumnDef,
  ExpandedState,
  getExpandedRowModel,
} from "@tanstack/react-table";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "@hello-pangea/dnd";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ChevronDown,
  ChevronRight,
  GripVertical,
  Pencil,
  Trash2,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/confirm-dialog";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { useDeleteCategory } from "@/hooks/categories/useDeleteCategory";
import { ToastAction } from "@/components/ui/toast";
import { renderErrorList } from "@/lib/formatter";
import { useUpdateCategoryOrder } from "@/hooks/categories/useUpdateCategoryOrder";

interface Category {
  id: string;
  title: string;
  articles_count: number;
  subcategories_count: number;
  subcategories?: Category[];
}

interface CategoriesTableProps {
  categories: Category[];
  onAddSubcategory?: (parentId: any) => void;
  onEditCategory?: (categoryId: any) => void;
  siteId: any;
}

export function CategoriesTable({
  categories,
  onAddSubcategory,
  onEditCategory,
  siteId,
}: CategoriesTableProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [expanded, setExpanded] = useState<ExpandedState>({});
  const [tableData, setTableData] = useState(categories);
  const { mutate: deleteCategory } = useDeleteCategory(siteId);
  const { mutate: mutateUpdateOrder } = useUpdateCategoryOrder(siteId);

  const handleDeleteCategory = useCallback(
    (id: string) => {
      deleteCategory(id, {
        onSuccess: () => {
          toast({
            title: "Category deleted",
            description: "Category was successfully deleted.",
          });
          queryClient.refetchQueries({ queryKey: ["categories"] });
        },
        onError: (error) => {
          // @ts-ignore
          const { errors } = error?.response?.data;
          toast({
            title: "Something went wrong",
            description: renderErrorList(errors),
            variant: "destructive",
            action: <ToastAction altText="Try again">Try again</ToastAction>,
          });
        },
      });
    },
    [deleteCategory, queryClient, toast],
  );

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const flatRows = table.getRowModel().rows;

    const fromRow = flatRows[result.source.index];
    const toRow = flatRows[result.destination.index];

    // ✅ Prevent dragging between different depth levels (e.g. top-level to subcategory)
    if (fromRow.depth !== toRow.depth) {
      toast({
        title: "Invalid move",
        description: "You can only reorder within the same level.",
        variant: "destructive",
      });
      return;
    }

    const newTableData = [...tableData];
    //const topLevelOnly = newTableData.filter((cat) => !cat.subcategories); // top-level only

    // 📦 Reorder logic only for top-level categories
    const [movedItem] = newTableData.splice(result.source.index, 1);
    newTableData.splice(result.destination.index, 0, movedItem);

    setTableData(newTableData);

    mutateUpdateOrder(
      {
        categoryId: result.draggableId,
        row_order_position: result.destination.index,
      },
      {
        onSuccess: () => {
          toast({
            title: "Category reordered",
            description: "The category order has been updated.",
          });
          queryClient.refetchQueries({ queryKey: ["categories"] });
        },
        onError: (error) => {
          // @ts-ignore
          const { errors } = error?.response?.data;
          toast({
            title: "Something went wrong",
            description: renderErrorList(errors),
            variant: "destructive",
            action: <ToastAction altText="Try again">Try again</ToastAction>,
          });
        },
      },
    );
  };

  const columns = useMemo<ColumnDef<Category>[]>(
    () => [
      {
        id: "drag",
        size: 30,
        cell: ({ row }) => (
          <div
            className="cursor-grab"
            style={{
              // Since rows are flattened by default,
              // we can use the row.depth property
              // and paddingLeft to visually indicate the depth
              // of the row
              paddingLeft: `${row.depth * 2}rem`,
            }}
          >
            <GripVertical className="w-4 h-4 text-[#18181B] ml-5" />
          </div>
        ),
        enableSorting: false,
      },
      {
        accessorKey: "title",
        size: 250,
        header: () => "Name",
        cell: ({ row, getValue }) => {
          const isExpanded = row.getIsExpanded();
          const canExpand = row.getCanExpand();

          return (
            <div
              className="flex items-center space-x-2"
              style={{
                // Since rows are flattened by default,
                // we can use the row.depth property
                // and paddingLeft to visually indicate the depth
                // of the row
                paddingLeft: `${row.depth * 1}rem`,
              }}
            >
              <div
                className="flex items-center justify-center"
                style={{
                  paddingLeft: `${row.depth * 1.5}rem`,
                  width: "1.5rem",
                }}
              >
                {canExpand ? (
                  <button
                    onClick={row.getToggleExpandedHandler()}
                    className="h-6 w-6 flex items-center justify-center"
                  >
                    {isExpanded ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </button>
                ) : (
                  <div className="h-6 w-6" />
                )}
              </div>
              <span className="truncate">{getValue() as string}</span>
            </div>
          );
        },
      },
      {
        accessorKey: "subcategories_count",
        header: () => "Subcategories",
        size: 80,
        cell: ({ row }) => row.original.subcategories_count || 0,
      },
      {
        accessorKey: "articles_count",
        size: 80,
        header: () => "Articles",
        cell: ({ row }) => row.original.articles_count || 0,
      },
      {
        id: "subcategory",
        size: 100,
        header: () => "Subcategory",
        cell: ({ row }) => (
          <Button
            variant="ghost"
            size="sm"
            className="cursor-pointer flex items-center gap-1"
            onClick={() => onAddSubcategory?.(row.original.id)}
          >
            <Plus className="w-4 h-4" />
            Add Subcategory
          </Button>
        ),
      },
      {
        id: "actions",
        size: 130,
        header: () => "",
        cell: ({ row }) => (
          <div className="flex gap-2 justify-end">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEditCategory?.(row.original.id)}
              className="flex items-center gap-2"
            >
              <Pencil className="w-4 h-4" />
              Edit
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
    [onAddSubcategory, onEditCategory, handleDeleteCategory],
  );

  const table = useReactTable({
    data: tableData,
    columns,
    state: { expanded },
    onExpandedChange: setExpanded,
    getSubRows: (row) => row?.subcategories ?? [],
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
  });

  useEffect(() => {
    setTableData(categories);
  }, [categories]);

  return (
    <div className="w-full border rounded-md overflow-hidden">
      <div className="w-full overflow-x-auto">
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="categories">
            {(provided) => (
              <Table className="table-fixed min-w-[700px]">
                <TableHeader>
                  {table.getHeaderGroups().map((headerGroup) => (
                    <TableRow key={headerGroup.id}>
                      {headerGroup.headers.map((header) => (
                        <TableHead
                          key={header.id}
                          className="text-left whitespace-nowrap text-sm text-muted-foreground"
                          style={{ width: header.getSize() || "auto" }}
                        >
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

                <TableBody ref={provided.innerRef} {...provided.droppableProps}>
                  {table.getRowModel().rows.map((row, index) =>
                    row.original?.id && row.depth === 0 ? (
                      <Draggable
                        key={row.id}
                        draggableId={row.original.id.toString()}
                        index={index}
                      >
                        {(provided) => (
                          <TableRow
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            className="cursor-default"
                          >
                            {row.getVisibleCells().map((cell) => (
                              <TableCell
                                key={cell.id}
                                className="p-2 whitespace-nowrap"
                                {...(cell.column.id === "drag"
                                  ? provided.dragHandleProps
                                  : {})}
                              >
                                {flexRender(
                                  cell.column.columnDef.cell,
                                  cell.getContext(),
                                )}
                              </TableCell>
                            ))}
                          </TableRow>
                        )}
                      </Draggable>
                    ) : (
                      <TableRow key={row.id} className="cursor-default">
                        {row.getVisibleCells().map((cell) => (
                          <TableCell
                            key={cell.id}
                            className="p-2 whitespace-nowrap"
                          >
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext(),
                            )}
                          </TableCell>
                        ))}
                      </TableRow>
                    ),
                  )}
                  {provided.placeholder}
                </TableBody>
              </Table>
            )}
          </Droppable>
        </DragDropContext>
      </div>
    </div>
  );
}
