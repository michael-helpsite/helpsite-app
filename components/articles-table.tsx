"use client";

import React, { useEffect, useState } from "react";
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
  MoreVertical,
  Copy,
  FileMinus,
  FileSignature,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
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
import { useDuplicateArticle } from "@/hooks/useDuplicateArticle";
import { useUnpublishArticle } from "@/hooks/useUnpublishArticle";
import { useRouter } from "next/navigation";
import { ArticleRequestModal } from "@/components/articles/article-request-modal";

interface Article {
  id: number;
  title: string;
  status: string;
  visibility: string;
  category_id: number | null;
  category_name: string | null;
  public_url: string | null;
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
  const router = useRouter();
  const queryClient = useQueryClient();
  const [tableData, setTableData] = useState(articles);
  const { mutate: mutateDelete } = useDeleteArticle(siteId);
  const { mutate: mutateUpdateOrder } = useUpdateArticleOrder(siteId);
  const { mutate: mutateDuplicate } = useDuplicateArticle(siteId);
  const { mutate: mutateUnpublish } = useUnpublishArticle(siteId);
  const [requestUpdateOpen, setRequestUpdateOpen] = useState(false);
  const [requestUpdateArticle, setRequestUpdateArticle] = useState<
    (typeof articles)[0] | null
  >(null);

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
            description: renderErrorList(errors),
            variant: "destructive",
            action: <ToastAction altText="Try again">Try again</ToastAction>,
          });
        },
      },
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
          description: renderErrorList(errors),
          variant: "destructive",
          action: <ToastAction altText="Try again">Try again</ToastAction>,
        });
      },
    });
  };

  const handleEdit = (articleId: number) => {
    router.push(`/sites/${siteId}/articles/${articleId}/edit`);
  };

  const handleUnpublish = (articleId: any, title: string) => {
    mutateUnpublish(articleId, {
      onSuccess: () => {
        toast({
          title: "Article unpublished",
          description: `${title} is now in draft status`,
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
          description: renderErrorList(errors),
          variant: "destructive",
          action: <ToastAction altText="Try again">Try again</ToastAction>,
        });
      },
    });
  };

  const handleRequestUpdate = (article: (typeof articles)[0]) => {
    setRequestUpdateArticle(article);
    setRequestUpdateOpen(true);
  };

  const handleDuplicateArticle = (articleId: number) => {
    mutateDuplicate(articleId, {
      onSuccess: (result: any) => {
        toast({
          title: "Article duplicated",
          description: "A copy has been created. You can now edit it freely.",
        });

        router.push(`/sites/${siteId}/articles/${result.id}/edit`);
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
                <a
                  href={`${row.public_url}`}
                  className="flex items-center gap-2 px-2 text-sm rounded-full bg-white border"
                  target="_blank"
                >
                  View <ExternalLink className="w-4 h-4" />
                </a>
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
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem onClick={() => handleEdit(row.id)}>
                  <Pencil className="mr-2 h-4 w-4" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleRequestUpdate(row)}>
                  <FileSignature className="mr-2 h-4 w-4" />
                  Request Update
                </DropdownMenuItem>
                <ConfirmDialog
                  title="Duplicate this article?"
                  description={`We’ll create a copy of this article in the same category. You can rename it and make edits without affecting the original.`}
                  confirmText="Duplicate Article"
                  confirmButtonClassName="bg-[#3B82F6] text-white hover:bg-blue-600 transition-colors"
                  cancelText="Cancel"
                  onConfirm={() => handleDuplicateArticle(row.id)}
                  triggerText={
                    <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                      <Copy className="mr-2 h-4 w-4" />
                      Duplicate
                    </DropdownMenuItem>
                  }
                />
                {row.status === "published" && (
                  <ConfirmDialog
                    title="Unpublish Article?"
                    description={`Unpublishing this article will immediately remove it from your live site and change its status to Draft. Are you sure you want to go ahead?`}
                    confirmText="Unpublish"
                    cancelText="Cancel"
                    onConfirm={() => handleUnpublish(row.id, row.title)}
                    confirmButtonClassName="bg-[#3B82F6] text-white hover:bg-blue-600 transition-colors"
                    triggerText={
                      <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                        <FileMinus className="mr-2 h-4 w-4" />
                        Unpublish
                      </DropdownMenuItem>
                    }
                  />
                )}
                <DropdownMenuSeparator />
                <ConfirmDialog
                  title="Delete Article?"
                  description={`Are you sure you want to delete "${row.title}"? This action cannot be undone.`}
                  confirmText="Delete"
                  cancelText="Cancel"
                  onConfirm={() => handleDelete(row.id)}
                  triggerText={
                    <DropdownMenuItem
                      className="text-red-600 focus:text-red-600"
                      onSelect={(e) => e.preventDefault()}
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  }
                />
              </DropdownMenuContent>
            </DropdownMenu>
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

  useEffect(() => {
    setTableData(articles);
  }, [articles]);

  // @ts-ignore
  return (
    <>
      <TooltipProvider>
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="articles" direction="vertical">
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="w-full border rounded-lg shadow-sm bg-white overflow-x-auto"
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
                            {...provided.draggableProps}
                            className="cursor-default"
                          >
                            {row.getVisibleCells().map((cell) => (
                              <TableCell
                                key={cell.id}
                                className={`p-4 whitespace-nowrap ${
                                  cell.column.id === "drag" ||
                                  cell.column.id === "global"
                                    ? "w-[52px] text-center"
                                    : ""
                                }`}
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
                    ))}
                    {provided.placeholder}
                  </TableBody>
                </Table>
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </TooltipProvider>
      <ArticleRequestModal
        open={requestUpdateOpen}
        onClose={() => setRequestUpdateOpen(false)}
        onSubmit={(data: any) => {
          console.log("Request update submitted:", data);
          // You can add API logic here
        }}
        // @ts-ignore
        siteId={siteId}
        // @ts-ignore
        article={requestUpdateArticle}
      />
    </>
  );
}
