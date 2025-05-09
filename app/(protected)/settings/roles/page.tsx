"use client";

import { useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  ColumnDef,
} from "@tanstack/react-table";
import { Plus, Pencil, Trash2, Loader2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { useRoles } from "@/hooks/roles/useRoles";
import Link from "next/link";
import ConfirmDialog from "@/components/confirm-dialog";
import { useDeleteRole } from "@/hooks/roles/useDeleteRole";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { ToastAction } from "@/components/ui/toast";
import { renderErrorList } from "@/lib/formatter";
import { ErrorMessage } from "@/components/error-message";

export default function RolesPage() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { data = [], isLoading, error } = useRoles();
  const { mutate: deleteRole } = useDeleteRole();

  const handleDeleteUserRole = (id: any) => {
    deleteRole(id, {
      onSuccess: () => {
        toast({
          title: "Role deleted",
          description: "Role deleted successful.",
        });

        queryClient.refetchQueries({
          queryKey: ["roles"],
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
            <Button asChild variant="outline" size="sm">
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
              onConfirm={() => handleDeleteUserRole(row.original.id)}
              // @ts-ignore
              triggerText={
                <Button variant="outline" size="sm" className="text-[#DC2626]">
                  <Trash2 className="w-4 h-4" />
                  Delete
                </Button>
              }
            />
          </div>
        ),
      },
    ],
    [handleDeleteUserRole],
  );

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (error) return <ErrorMessage error={error} resource="roles" />;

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
              className="text-[#00F]"
            >
              Learn more.
            </a>
          </p>
        </div>
      </div>

      <Button
        asChild
        className="bg-[#3B82F6] text-white hover:bg-blue-600 transition-colors"
      >
        <Link href="/settings/roles/new">
          <Plus className="w-4 h-4" /> New Role
        </Link>
      </Button>

      <hr className="border-t border-gray-200" />

      <div className="w-full border rounded-md overflow-hidden">
        {isLoading ? (
          <Loader2Icon className="animate-spin" />
        ) : (
          <div className="w-full overflow-x-auto">
            <Table className="min-w-full">
              <TableBody>
                {table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell
                        key={cell.id}
                        className="py-3 whitespace-nowrap"
                      >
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
          </div>
        )}
      </div>
    </div>
  );
}
