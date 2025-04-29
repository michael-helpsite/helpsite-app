import * as React from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Trash2 } from "lucide-react";
import ConfirmDialog from "@/components/confirm-dialog";
import { useToast } from "@/hooks/use-toast";
import { LoadingButton } from "@/components/loading-button";
import { useQueryClient } from "@tanstack/react-query";
import {useDeleteApiKey} from "@/hooks/api-keys/useDeleteApiKey";
import { ToastAction } from "@/components/ui/toast";
import { renderErrorList } from "@/lib/formatter";

interface RedirectsTableProps {
  redirects?: any[];
  siteId: string | number | string[];
}

export default function RedirectsTable({
  redirects,
  siteId,
}: RedirectsTableProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const data = React.useMemo(() => redirects || [], [redirects]);

  const { mutate: deleteRedirect, isPending: isPendingDeleteRedirect } =
    useDeleteApiKey(siteId);

  const handleDelete = (id: number) => {
    deleteRedirect(id, {
      onSuccess: () => {
        toast({
          title: "API Key deleted",
          description: "API Key was successfully updated.",
        });

        queryClient.invalidateQueries({
          queryKey: ["site", siteId, "api_keys"],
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

  const columns = [
    {
      accessorKey: "from",
      header: "Key",
      cell: ({ row }: any) => (
        <span className="text-sm text-[#18181B] font-medium">
          {row.original.token_mask}
        </span>
      ),
    },
    {
      accessorKey: "to",
      header: "Created",
      cell: ({ row }: any) => (
        <span className="text-sm text-[#18181B] font-medium">
          {row.original.created_at_ago} by {row.original.created_by}
        </span>
      ),
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }: any) => (
        <ConfirmDialog
          title="Delete Redirect"
          description={`Are you sure you want to delete? This action cannot be undone.`}
          confirmText="Delete"
          cancelText="Cancel"
          onConfirm={() => handleDelete(row.original.id)}
          // @ts-ignore
          triggerText={
            <LoadingButton
              variant="outline"
              className="border border-destructive text-destructive hover:bg-destructive/10"
              size="sm"
              loading={isPendingDeleteRedirect}
            >
              <Trash2 className="h-4 w-4" />
            </LoadingButton>
          }
        />
      ),
    },
  ];

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-[#18181B] text-base leading-none font-medium">
          API Keys ({data.length})
        </h2>
      </div>

      <div className="border border-[color:var(--HelpSite-border,#E4E4E7)] rounded-md">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow
                key={headerGroup.id}
                className="border-b border-[color:var(--HelpSite-border,#E4E4E7)]"
              >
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
              <TableRow
                key={row.id}
                className="border-b border-[color:var(--HelpSite-border,#E4E4E7)]"
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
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
