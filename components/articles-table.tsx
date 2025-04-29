"use client";

import React, { useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  ColumnDef,
} from "@tanstack/react-table";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import {
  GripVertical,
  Trash2,
  ExternalLink,
  Pencil,
  Earth,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import ConfirmDialog from "@/components/confirm-dialog";
import { useDeleteArticle } from "@/hooks/useDeleteArticle";
import { useQueryClient } from "@tanstack/react-query";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { renderErrorList } from "@/lib/formatter";
import { ToastAction } from "@/components/ui/toast";
import { useToast } from "@/hooks/use-toast";
import { useUpdateArticleOrder } from "@/hooks/articles/useUpdateArticleOrder";

interface Article {
  id: number;
  title: string;
  status: string;
  visibility: string;
  category_id: number | null;
  category_name: string | null;
}

interface ArticlesTableProps {
  articles: Article[];
  siteId?: string | string[];
}

export default function ArticlesTable({
  articles,
  siteId,
}: ArticlesTableProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [tableData, setTableData] = useState(articles);
  const { mutate: mutateDelete } = useDeleteArticle(siteId);
  const { mutate: mutateUpdateOrder } = useUpdateArticleOrder(siteId);

  const handleDragEnd = (result: any) => {
    if (!result.destination) return;

    const fromIndex = result.source.index;
    const toIndex = result.destination.index;

    const items = [...tableData];
    const [reorderedItem] = items.splice(fromIndex, 1);
    items.splice(toIndex, 0, reorderedItem);

    setTableData(items);

    mutateUpdateOrder(
      {
        articleId: result.draggableId,
        row_order_position: toIndex,
      },
      {
        onSuccess: () => {
          toast({
            title: "Article ordered successfully",
            description: "Article was successfully ordered.",
          });

          queryClient.refetchQueries({
            queryKey: ["articles"],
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
      },
    );

    console.log(
      `Moved item "${reorderedItem.title}" from ${fromIndex + 1} to ${toIndex + 1}`,
    );
  };

  const handleDelete = (articleId: number) => {
    mutateDelete(articleId, {
      onSuccess: () => {
        toast({
          title: "Article deleted successfully",
          description: "Article was successfully deleted.",
        });

        queryClient.refetchQueries({
          queryKey: ["articles"],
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

  const columns: ColumnDef<Article>[] = [
    {
      id: "drag",
      cell: () => (
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="cursor-grab">
              <GripVertical className="w-4 h-4 text-[#18181B]" />
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>To reorder, first choose a category on the left</p>
          </TooltipContent>
        </Tooltip>
      ),
      enableSorting: false,
    },
    {
      id: "visibility",
      enableSorting: false,
      cell: (info) => {
        const row = info.row.original;
        return row.visibility == "public_visibility" ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <Earth className="w-4 h-4 text-[#09090B]" />
            </TooltipTrigger>
            <TooltipContent>
              <p>Visible only to logged in users</p>
            </TooltipContent>
          </Tooltip>
        ) : (
          <Tooltip>
            <TooltipTrigger asChild>
              <Lock className="w-4 h-4 text-[#09090B]" />
            </TooltipTrigger>
            <TooltipContent>
              <p>Visible to anyone who can view this site</p>
            </TooltipContent>
          </Tooltip>
        );
      },
    },
    // Article Title + Category + Status (All in One Column)
    {
      accessorKey: "title",
      header: "Article",
      cell: (info) => {
        const row = info.row.original;
        return (
          <div className="flex w-full gap-2">
            {/* Left Side: Article Title & Category */}
            <div className="flex flex-col">
              <Link
                href={`/sites/${siteId}/articles/${row.id}/edit`}
                className="text-indigo-500"
              >
                {row.title}
              </Link>
              <span className="text-sm text-gray-500">
                {row.category_name || "Uncategorized"}
              </span>
            </div>
            {/* Right Side: Status Pill with Icon */}
            <div>
              {row.status === "published" ? (
                <Link
                  href={`/articles/${row.id}`}
                  className="flex items-center gap-2 px-2 text-sm rounded-full bg-white border"
                >
                  View <ExternalLink className="w-4 h-4" />
                </Link>
              ) : (
                <span className="flex items-center gap-2 px-2 text-sm rounded-full bg-[#FB923C] border text-white">
                  <Pencil className="w-3 h-3" /> Draft
                </span>
              )}
            </div>
          </div>
        );
      },
    },
    // Delete Button
    {
      id: "actions",
      cell: (info) => {
        const row = info.row.original;
        return (
          <div className="text-right">
            <ConfirmDialog
              title="Delete Article?"
              description={`Are you sure you want to delete "${row.title}"? This action cannot be undone.`}
              confirmText="Delete"
              cancelText="Cancel"
              onConfirm={() => handleDelete(row.id)}
              // @ts-ignore
              triggerText={
                <Button
                  size="icon"
                  className="bg-[#DC2626] text-white hover:bg-red-700 shadow-none drop-shadow-none"
                >
                  <Trash2 className="h-4" />
                </Button>
              }
            />
          </div>
        );
      },
      enableSorting: false,
    },
  ];

  const table = useReactTable({
    data: tableData,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <TooltipProvider>
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="articles" direction="vertical">
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className="w-full border rounded-lg shadow-sm bg-white"
            >
              <Table>
                <TableBody>
                  {table.getRowModel().rows.map((row, index) => (
                    <Draggable
                      key={row.original.id}
                      draggableId={row.original.id.toString()}
                      index={index}
                    >
                      {(provided) => (
                        <TableRow
                          ref={provided.innerRef}
                          {...provided.draggableProps} // Attach only to row
                          className="cursor-default" // Prevent entire row from being draggable
                        >
                          {row.getVisibleCells().map((cell) => (
                            <TableCell
                              key={cell.id}
                              className={`p-4 ${
                                cell.column.id === "drag" ||
                                cell.column.id === "global"
                                  ? "w-[52px] text-center"
                                  : ""
                              }`}
                              {...(cell.column.id === "drag"
                                ? provided.dragHandleProps
                                : {})} // Attach drag handle only to icon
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
                  ))}
                  {provided.placeholder}
                </TableBody>
              </Table>
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </TooltipProvider>
  );
}
