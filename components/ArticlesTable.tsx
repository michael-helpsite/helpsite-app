"use client";

import { useState } from "react";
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
  Globe,
  Trash2,
  ExternalLink,
  Pencil,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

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
}

export default function ArticlesTable({ articles }: ArticlesTableProps) {
  const [tableData, setTableData] = useState(articles);

  // Handle Drag End
  const handleDragEnd = (result: any) => {
    if (!result.destination) return;

    const items = [...tableData];
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setTableData(items);
  };

  // Define Table Columns
  const columns: ColumnDef<Article>[] = [
    // Drag Icon
    {
      id: "drag",
      cell: () => (
        <GripVertical className="w-4 h-4 cursor-grab text-gray-400" />
      ),
      enableSorting: false,
    },
    // Globe Icon (Visibility)
    {
      id: "global",
      cell: () => <Globe className="w-4 h-4 text-gray-400" />,
      enableSorting: false,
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
              <span className="font-medium">{row.title}</span>
              <span className="text-sm text-gray-500">
                {row.category_name || "Uncategorized"}
              </span>
            </div>
            {/* Right Side: Status Pill with Icon */}
            <div>
              {row.status === "published" ? (
                <Link
                  href={`/articles/${row.id}`}
                  className="flex items-center gap-2 px-2 py-1 text-sm rounded-md font-semibold bg-green-100 text-green-800 hover:bg-green-200"
                >
                  View <ExternalLink className="w-4 h-4" />
                </Link>
              ) : (
                <span className="flex items-center gap-2 px-2 py-1 text-sm rounded-md font-semibold bg-yellow-100 text-yellow-800">
                  Draft <Pencil className="w-4 h-4" />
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
      cell: () => (
        <Button
          size="icon"
          className="bg-[#DC2626] text-white hover:bg-red-700"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      ),
      enableSorting: false,
    },
  ];

  // Initialize React Table
  const table = useReactTable({
    data: tableData,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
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
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className="cursor-grab"
                      >
                        {row.getVisibleCells().map((cell) => (
                          <TableCell key={cell.id} className="p-3">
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
  );
}
