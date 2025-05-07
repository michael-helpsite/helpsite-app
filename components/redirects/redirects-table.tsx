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
import { useDeleteAllRedirects } from "@/hooks/redirects/useDeleteAllRedirects";
import { useDeleteRedirect } from "@/hooks/redirects/useDeleteRedirect";
import { useToast } from "@/hooks/use-toast";
import { LoadingButton } from "@/components/loading-button";
import { useQueryClient } from "@tanstack/react-query";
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

  const { mutate: deleteAllRedirects, isPending: isPendingDeleteAllRedirects } =
    useDeleteAllRedirects(siteId);
  const { mutate: deleteRedirect, isPending: isPendingDeleteRedirect } =
    useDeleteRedirect(siteId);

  const handleDelete = (id: number) => {
    deleteRedirect(id, {
      onSuccess: () => {
        toast({
          title: "Redirect deleted",
          description: "Redirect was successfully updated.",
        });

        queryClient.refetchQueries({
          queryKey: ["site", siteId, "redirects"],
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

  const columns = [
    {
      accessorKey: "from",
      header: "Redirect From",
      cell: ({ row }: any) => (
        <span className="text-sm text-[#18181B] font-medium">
          {row.original.from}
        </span>
      ),
    },
    {
      accessorKey: "to",
      header: "Redirect To",
      cell: ({ row }: any) => (
        <span className="text-sm text-[#18181B] font-medium">
          {row.original.to}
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

  const handleDeleteAll = () => {
    deleteAllRedirects(undefined, {
      onSuccess: () => {
        toast({
          title: "Redirects deleted",
          description: "Redirects was successfully updated.",
        });

        queryClient.refetchQueries({
          queryKey: ["site", siteId, "redirects"],
        });
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Something went wrong!",
        });
      },
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-[#18181B] text-base leading-none font-medium">
          Redirects ({data.length})
        </h2>
        <ConfirmDialog
          title="Delete All"
          description={`Are you sure you want to delete all? This action cannot be undone.`}
          confirmText="Delete"
          cancelText="Cancel"
          onConfirm={() => handleDeleteAll()}
          // @ts-ignore
          triggerText={
            <LoadingButton
              variant="outline"
              className="border border-destructive text-destructive hover:bg-destructive/10 text-sm font-medium rounded-md"
              loading={isPendingDeleteAllRedirects}
            >
              <Trash2 className="h-4 w-4" /> Delete All
            </LoadingButton>
          }
        />
      </div>

      <div className="border border-[color:var(--HelpSite-border,#E4E4E7)] rounded-md">
        <div className="w-full overflow-x-auto">
          <Table className="min-w-[600px]">
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow
                  key={headerGroup.id}
                  className="border-b border-[color:var(--HelpSite-border,#E4E4E7)]"
                >
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      className="whitespace-nowrap text-sm font-medium text-muted-foreground"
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

            <TableBody>
              {table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  className="border-b border-[color:var(--HelpSite-border,#E4E4E7)]"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className="whitespace-nowrap text-sm text-gray-900"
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
      </div>
    </div>
  );
}
