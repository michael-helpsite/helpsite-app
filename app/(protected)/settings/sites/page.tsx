"use client";

import { useRouter } from "next/navigation";
import { useSites } from "@/hooks/sites/useSites";
import React, { useState } from "react";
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
  Plus,
  Copy,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
} from "@/components/ui/alert-dialog";
import { useExportSites } from "@/hooks/sites/useExportSites";
import { Separator } from "@/components/ui/separator";
import { Loader2Icon } from "lucide-react";
import { ErrorMessage } from "@/components/error-message";
import { renderErrorList } from "@/lib/formatter";
import { ToastAction } from "@/components/ui/toast";
import { useDuplicateSite } from "@/hooks/sites/useDuplicateSite";
import { useToast } from "@/hooks/use-toast";
import { DuplicateSiteDialog } from "./duplicate-site-dialog";
import { useDeleteSite } from "@/hooks/sites/useDeleteSite";
import { useQueryClient } from "@tanstack/react-query";

export default function SitesPage() {
  const router = useRouter();
  const { data: sites, isLoading, error } = useSites();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { exportCSV } = useExportSites();
  const { toast } = useToast();
  const { mutate: mutateDuplicate } = useDuplicateSite();
  const { mutate: mutateDelete } = useDeleteSite();
  const queryClient = useQueryClient();

  const [duplicateDialogOpen, setDuplicateDialogOpen] = useState(false);
  const [siteToDuplicate, setSiteToDuplicate] = useState<any>(null);
  const [selectedSite, setSelectedSite] = useState<any>(null);

  const handleDeleteSite = () => {
    if (!selectedSite) return;
    mutateDelete(selectedSite.id, {
      onSuccess: () => {
        setIsDialogOpen(false);
        toast({
          title: "Site deleted",
          description: "Site deleted successful.",
        });

        queryClient.refetchQueries({
          queryKey: ["sites"],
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

  const handleSubmitDuplicate = (formData: any) => {
    if (!siteToDuplicate) return;
    mutateDuplicate(
      { siteId: siteToDuplicate.id, payload: formData },
      {
        onSuccess: (result: any) => {
          toast({
            title: "Site duplicated",
            description: "A copy has been created. You can now edit it freely.",
          });
          setDuplicateDialogOpen(false);
          router.push(`/sites/${result.id}/edit`);
        },
        onError: (error) => {
          // @ts-ignore
          const { errors } = error?.response?.data ?? {};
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

  const columns: ColumnDef<any>[] = [
    {
      accessorKey: "title",
      header: "Site",
      cell: ({ row }) => (
        <div className="flex flex-col">
          <a href="#" className="text-[#00F] hover:underline">
            {row.original.title}
          </a>
          <span className="text-sm text-gray-500">
            {row.original.articles_count || 0} articles
          </span>
        </div>
      ),
    },
    {
      accessorKey: "subdomain",
      header: "URL",
      cell: ({ row }) => (
        <a
          href={`https://${row.original.subdomain}.helpsite.com`}
          target="_blank"
          className="text-[#00F] hover:underline"
        >
          {row.original.subdomain}.helpsite.com
        </a>
      ),
    },
    {
      accessorKey: "privacy",
      header: "Privacy",
      cell: ({ row }) => (
        <span className="text-gray-700">
          {row.original.privacy || "Public"}
        </span>
      ),
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon">
              <MoreVertical className="w-5 h-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="p-0 max w-[200px]">
            <DropdownMenuItem
              className="p-2"
              onClick={() => router.push(`/sites/${row.original.id}/edit`)}
            >
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuItem className="p-2">
              <Folder className="w-4 h-4 mr-2" />
              Categories ({row.original.articles_count || 0})
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={(e) => {
                e.preventDefault();
                setSiteToDuplicate(row.original);
                setDuplicateDialogOpen(true);
              }}
            >
              <Copy className="mr-2 h-4 w-4" />
              Duplicate
            </DropdownMenuItem>
            <Separator />
            <DropdownMenuItem onClick={exportCSV} className="p-2">
              <TableIcon className="w-4 h-4 mr-2" />
              Export
            </DropdownMenuItem>
            <Separator />
            <DropdownMenuItem
              className="text-red-600 p-2"
              onClick={() => {
                setSelectedSite(row.original);
                setIsDialogOpen(true);
              }}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];

  const table = useReactTable({
    data: sites || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (error) return <ErrorMessage error={error} resource="sites" />;

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="text-[#18181B] text-lg font-medium leading-[28px]">
          Manage Sites
        </h1>
        <p className="text-[#71717A] text-sm">
          These are your unique company knowledge bases.
        </p>
      </div>

      <Button
        className="bg-[#3B82F6] text-white rounded-md text-sm px-4 py-2 hover:bg-blue-600 transition-colors"
        onClick={() => router.push("/settings/sites/new")}
      >
        <Plus /> New Site
      </Button>

      {isLoading ? (
        <Loader2Icon className="animate-spin" />
      ) : (
        <div className="border rounded-lg overflow-hidden">
          <div className="w-full overflow-x-auto">
            <Table className="min-w-[600px]">
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <TableHead
                        key={header.id}
                        className="text-[#71717A] text-sm font-medium whitespace-nowrap"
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
                {sites.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="text-center text-gray-500"
                    >
                      No sites available.
                    </TableCell>
                  </TableRow>
                ) : (
                  table.getRowModel().rows.map((row) => (
                    <TableRow key={row.id}>
                      {row.getVisibleCells().map((cell) => (
                        <TableCell
                          key={cell.id}
                          className="text-sm text-gray-900 whitespace-nowrap"
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext(),
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      )}

      <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <AlertDialogContent className="rounded-lg">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Site</AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogDescription>
            Are you sure you want to delete this site? This action cannot be
            undone.
          </AlertDialogDescription>
          <AlertDialogFooter>
            <Button onClick={() => setIsDialogOpen(false)} variant="outline">
              Cancel
            </Button>
            <Button
              className="bg-[#DC2626] text-white"
              onClick={() => handleDeleteSite()}
            >
              Delete
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {siteToDuplicate && (
        <DuplicateSiteDialog
          open={duplicateDialogOpen}
          onClose={() => setDuplicateDialogOpen(false)}
          onSubmit={handleSubmitDuplicate}
          originalSubdomain={siteToDuplicate.subdomain}
        />
      )}
    </div>
  );
}
