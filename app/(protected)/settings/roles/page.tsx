"use client";

import { useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  ColumnDef,
} from "@tanstack/react-table";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { useRoles } from "@/hooks/roles/useRoles"; // adjust path as needed
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import ConfirmDialog from "@/components/confirm-dialog";
import { useDeleteRole } from "@/hooks/roles/useDeleteRole";

export default function RolesPage() {
  const { data = [], isLoading } = useRoles();
  const { mutate: deleteRole } = useDeleteRole();

  const columns = useMemo<ColumnDef<{ id: number; name: string }>[]>(
    () => [
      {
        accessorKey: "name",
        cell: ({ row }) => (
          <span className="text-sm font-medium text-[#18181B]">
            {row.original.name}
          </span>
        ),
      },
      {
        id: "actions",
        cell: ({ row }) => (
          <div className="flex gap-6 justify-end">
            <Button asChild variant="ghost" size="sm">
              <Link href={`/settings/roles/${row.original.id}/edit`}>
                <Pencil className="w-4 h-4" />
                Edit
              </Link>
            </Button>
            <ConfirmDialog
              title="Delete Article?"
              description={`Are you sure you want to delete "${row.original.name}"? This action cannot be undone.`}
              confirmText="Delete"
              cancelText="Cancel"
              onConfirm={() => deleteRole(row.original.id)}
              // @ts-ignore
              triggerText={
                <Button
                  variant="destructive"
                  size="sm"
                  className="text-white bg-[#DC2626]"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </Button>
              }
            />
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
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-medium text-[#18181B]">Manage Roles</h1>
          <p className="text-sm ">
            Create and manage custom roles to assign user permissions on a
            per-site basis.{" "}
            <a
              href="https://help.helpsite.com/articles/7915-user-permissions-roles"
              className="text-[#3B82F6]"
            >
              Learn more.
            </a>
          </p>
        </div>
      </div>

      <Button asChild className="bg-[#3B82F6] text-white">
        <Link href="/settings/roles/new">
          <Plus className="w-4 h-4" /> New Role
        </Link>
      </Button>

      <hr className="border-t border-gray-200" />

      <div className="w-full border rounded-md overflow-hidden">
        {isLoading ? (
          <div className="p-4 space-y-2">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
          </div>
        ) : (
          <Table>
            <TableBody>
              {table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="py-3">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}
