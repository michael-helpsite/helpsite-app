"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  ColumnDef,
} from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  MoreVertical,
  Settings,
  Folder,
  Table as TableIcon,
  Trash2,
} from "lucide-react";

// Sample Data
const sites = [
  {
    id: 1,
    name: "Company A",
    url: "company-a.helpsite.com",
    articles: 7,
    email: "company_a@helpsite.com",
    privacy: "Public",
  },
  {
    id: 2,
    name: "Company B",
    url: "company-b.helpsite.com",
    articles: 12,
    email: "company_b@helpsite.com",
    privacy: "Private",
  },
];

// Column Definitions
const columns: ColumnDef<(typeof sites)[0]>[] = [
  {
    accessorKey: "name",
    header: "Status",
    cell: ({ row }) => (
      <div className="flex flex-col">
        <a href="#" className="text-blue-600 hover:underline">
          {row.original.name}
        </a>
        <span className="text-sm text-gray-500">
          {row.original.articles} articles
        </span>
      </div>
    ),
  },
  {
    accessorKey: "url",
    header: "URL",
    cell: ({ row }) => (
      <a
        href={`https://${row.original.url}`}
        target="_blank"
        className="text-blue-600 hover:underline"
      >
        {row.original.url}
      </a>
    ),
  },
  {
    accessorKey: "privacy",
    header: "Privacy",
    cell: ({ row }) => (
      <span className="text-gray-700">{row.original.privacy}</span>
    ),
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon">
            <MoreVertical className="w-5 h-5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Folder className="w-4 h-4 mr-2" />
            Categories ({row.original.articles})
          </DropdownMenuItem>
          <DropdownMenuItem>
            <TableIcon className="w-4 h-4 mr-2" />
            Export
          </DropdownMenuItem>
          <DropdownMenuItem className="text-red-600">
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
];

export default function SitesPage() {
  const router = useRouter();
  const [tableData] = useState(sites);

  const table = useReactTable({
    data: tableData,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      {/* Header Section */}
      <div>
        <h1 className="text-[#18181B] text-lg font-medium leading-[28px]">
          Manage Sites
        </h1>
        <p className="text-[#71717A] text-sm">
          These are your unique company knowledge bases.
        </p>
      </div>

      {/* New Site Button */}
      <Button
        className="bg-[#3B82F6] text-white rounded-md text-sm px-4 py-2"
        onClick={() => router.push("/sites/new")}
      >
        New Site
      </Button>

      {/* Table */}
      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="bg-gray-100">
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className="text-[#71717A] text-sm font-medium"
                  >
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
                  <TableCell key={cell.id} className="text-sm text-gray-900">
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
