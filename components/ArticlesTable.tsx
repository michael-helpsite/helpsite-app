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
import { GripVertical, Lock, Globe, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

// Dummy data
const initialData = [
  {
    id: "1",
    title: "What is HelpSite?",
    description: "Something about HelpSite",
  },
  {
    id: "2",
    title: "Can I create more than one site?",
    description: "Yes, you can.",
  },
  {
    id: "3",
    title: "Will my knowledge base be more user-friendly?",
    description: "Definitely!",
  },
];

// Define the columns
const columns: ColumnDef<any>[] = [
  {
    id: "drag",
    cell: () => <GripVertical className="w-4 h-4 cursor-grab text-gray-400" />,
    enableSorting: false,
  },
  {
    id: "lock",
    cell: () => <Lock className="w-4 h-4 text-gray-400" />,
    enableSorting: false,
  },
  {
    accessorKey: "title",
    header: "Title",
    cell: (info) => <span>{info.getValue()}</span>,
  },
  {
    accessorKey: "description",
    header: "Description",
    cell: (info) => <span className="text-gray-500">{info.getValue()}</span>,
  },
  {
    id: "global",
    cell: () => <Globe className="w-4 h-4 text-gray-400" />,
    enableSorting: false,
  },
  {
    id: "actions",
    cell: () => (
      <Button variant="ghost" size="icon">
        <Trash2 className="w-4 h-4 text-red-500" />
      </Button>
    ),
    enableSorting: false,
  },
];

export default function ArticlesTable() {
  const [tableData, setTableData] = useState(initialData);

  // Handle Drag End
  const handleDragEnd = (result: any) => {
    if (!result.destination) return;

    const items = [...tableData];
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setTableData(items);
  };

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
            className="w-full border rounded-lg shadow-sm"
          >
            <Table>
              <TableBody>
                {table.getRowModel().rows.map((row, index) => (
                  <Draggable
                    key={row.original.id}
                    draggableId={row.original.id}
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
