"use client";

import { useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";
import {
  Pencil,
  Trash2,
  LockKeyhole,
  LockKeyholeOpen,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectLabel,
  SelectItem,
  SelectSeparator,
} from "@/components/ui/select";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { useTeamMembers } from "@/hooks/teams/useTeamMembers";
import ConfirmDialog from "@/components/confirm-dialog";
import InviteForm from "@/components/invite-form";
import { Loader2Icon } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { useSendInvitation } from "@/hooks/users/useSendInvitation";
import { useQueryClient } from "@tanstack/react-query";
import { useUpdateUserRole } from "@/hooks/users/useUpdateUserRole";
import { useRemoveUser } from "@/hooks/users/useRemoveUser";
import { useToast } from "@/hooks/use-toast";
import { ToastAction } from "@/components/ui/toast";
import { renderErrorList } from "@/lib/formatter";
import { useRouter } from "next/navigation";
import { ErrorMessage } from "@/components/error-message";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function TeamPage() {
  const { toast } = useToast();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [editingRoleId, setEditingRoleId] = useState<number | null>(null);
  const [selectedRoleId, setSelectedRoleId] = useState<{
    [userId: number]: string;
  }>({});
  const {
    data: { users = [], roles = [] } = {},
    isLoading,
    error,
  } = useTeamMembers();
  const { mutate: resendInvitation } = useSendInvitation();
  const { mutate: updateUserRole } = useUpdateUserRole();
  const { mutate: deleteUerRole } = useRemoveUser();

  const handleResendInvitation = (user: any) => {
    resendInvitation(
      { email: user.email, role: user.role },
      {
        onSuccess: () => {
          toast({
            title: "Resend successful",
            description: "Resend was successful.",
          });

          queryClient.refetchQueries({
            queryKey: ["team-members"],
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

  const handleUpdateUserRole = (userId: any, role: any) => {
    updateUserRole(
      { userId: userId, custom_or_static_role_id: role },
      {
        onSuccess: () => {
          toast({
            title: "Role update",
            description: "Role update successful.",
          });

          queryClient.refetchQueries({
            queryKey: ["team-members"],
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

  const handleDeleteUserRole = (userId: any) => {
    deleteUerRole(userId, {
      onSuccess: () => {
        toast({
          title: "Team member deleted",
          description: "Team member deleted successful.",
        });

        queryClient.refetchQueries({
          queryKey: ["team-members"],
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
      header: "Name",
      accessorKey: "name",
      enableResizing: false,
      size: 400,
      // @ts-ignore
      cell: ({ row }) => {
        const user = row.original;
        return (
          <div className="flex items-center space-x-3">
            <Avatar>
              <AvatarImage src={user.avatar_url} alt={user.full_name} />
              <AvatarFallback>
                {(user.full_name || user.email || "U")
                  .slice(0, 2)
                  .toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex gap-3 items-center">
              <div>
                <p className="text-sm font-medium text-[#18181B] truncate">
                  {user.full_name}
                </p>
                <p className="text-sm text-[#71717A] truncate">{user.email}</p>
              </div>
              <div>
                {user.is_current_user && (
                  <span className="text-white bg-[#09090B] text-xs font-semibold leading-4 rounded-full px-2 py-[2px] inline-block mt-1">
                    You 👍
                  </span>
                )}

                {user.is_pending && (
                  <div className="flex">
                    <div className="inline-flex items-center justify-center gap-2 mt-1 rounded-full border border-transparent bg-[#F4A462] px-[10px] py-[2px] text-xs font-medium text-white">
                      Pending
                    </div>
                    <Button
                      variant="link"
                      className="text-sm text-blue-600"
                      onClick={() => handleResendInvitation(user)}
                    >
                      resend invitation
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      header: "2FA",
      enableResizing: false,
      size: 75,
      accessorKey: "otp_required_for_login",
      // @ts-ignore
      cell: ({ row }) => {
        const enabled = row.original.otp_required_for_login;
        const Icon = enabled ? LockKeyhole : LockKeyholeOpen;
        const tooltipText = enabled
          ? "Two Factor Authentication is enabled"
          : "Two Factor Authentication is not enabled";

        return (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <span className="cursor-default">
                  <Icon className="text-[#71717A] w-4 h-4" />
                </span>
              </TooltipTrigger>
              <TooltipContent className="text-xs max-w-xs">
                {tooltipText}
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        );
      },
    },
    {
      header: () => (
        <div className="flex items-center gap-1">
          Role
          <a
            href="https://help.helpsite.com/articles/7915-user-permissions-roles"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800"
          >
            <Image
              src="/images/icons/question.svg"
              alt="HelpSite Logo"
              width={16}
              height={16}
            />
          </a>
        </div>
      ),
      accessorKey: "role",
      enableResizing: false,
      size: 300,
      // @ts-ignore
      cell: ({ row }) => {
        const user = row.original;
        const isEditing = editingRoleId === user.id;

        return isEditing ? (
          <div className="w-[300px] flex gap-2 items-center">
            <Select
              name="user[custom_or_static_role_id]"
              defaultValue={user.role}
              onValueChange={(val) => {
                if (val === "customize") {
                  router.push("/settings/roles");
                  return;
                }

                setSelectedRoleId((prev) => ({ ...prev, [user.id]: val }));
              }}
            >
              <SelectTrigger className="border border-[#E4E4E7] rounded-md h-10 w-full">
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                {roles.map(([groupLabel, items]: any, groupIdx: any) => (
                  <SelectGroup key={groupIdx}>
                    <SelectLabel>{groupLabel}</SelectLabel>
                    {items.map(([label, val]: any) => (
                      <SelectItem key={val} value={val}>
                        {label}
                      </SelectItem>
                    ))}
                    {groupIdx < roles.length - 1 && <SelectSeparator />}
                  </SelectGroup>
                ))}
                <SelectSeparator />
                <SelectItem
                  className="opacity-100 font-medium text-blue-600"
                  value="customize"
                >
                  Customize roles →
                </SelectItem>
              </SelectContent>
            </Select>

            <Button
              size="sm"
              className="bg-[#3B82F6] text-white rounded-md mt-2"
              onClick={() =>
                handleUpdateUserRole(
                  user.id,
                  selectedRoleId[user.id] || user.role,
                )
              }
            >
              <Check className="w-4 h-4 mr-1" />
            </Button>
          </div>
        ) : (
          <div className="w-[300px] flex gap-2 items-center justify-between">
            <span className="text-sm text-[#71717A] truncate">
              {user.role_label}
            </span>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setEditingRoleId(user.id)}
            >
              <Pencil className="w-4 h-4" />
            </Button>
          </div>
        );
      },
    },
    {
      header: "",
      id: "actions",
      enableResizing: false,
      size: 75,
      // @ts-ignore
      cell: ({ row }) => {
        const user = row.original;

        return (
          <div className="flex space-x-2 text-right">
            <ConfirmDialog
              title="Delete Article?"
              description={`Are you sure you want to delete "${row.original.email}"? This action cannot be undone.`}
              confirmText="Delete"
              cancelText="Cancel"
              onConfirm={() => handleDeleteUserRole(user.id)}
              // @ts-ignore
              triggerText={
                <Button
                  size="icon"
                  className="bg-[#DC2626] text-white hover:bg-red-700 shadow-none drop-shadow-none"
                  disabled={user.is_current_user}
                >
                  <Trash2 className="h-4" />
                </Button>
              }
            />
          </div>
        );
      },
    },
  ];

  const table = useReactTable({
    data: users,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (error) return <ErrorMessage error={error} resource="teams" />;

  return (
    <div className="max-w-5xl space-y-10">
      <div>
        <h1 className="text-[18px] leading-[28px] font-medium text-[#18181B]">
          Invite teammate
        </h1>
        <p className="text-sm leading-[20px] text-[#71717A]">
          These are your unique company knowledge bases.
        </p>

        <InviteForm roles={roles} />
      </div>

      <Separator />

      {isLoading ? (
        <Loader2Icon className="animate-spin" />
      ) : (
        <div>
          <h2 className="text-[18px] leading-[28px] font-medium text-[#18181B]">
            Team members ({users.length})
          </h2>
          <p className="text-sm leading-[20px] text-[#71717A]">
            These are your unique company knowledge bases.
          </p>

          <div className="border rounded-md overflow-hidden mt-8">
            <div className="w-full overflow-x-auto">
              <Table className="table-fixed min-w-[700px]">
                <TableHeader>
                  {table.getHeaderGroups().map((headerGroup) => (
                    <TableRow key={headerGroup.id}>
                      {headerGroup.headers.map((header) => (
                        <TableHead
                          key={header.id}
                          className="text-left whitespace-nowrap text-sm text-muted-foreground"
                          style={{
                            width: header.getSize()
                              ? `${header.getSize()}px`
                              : "auto",
                          }}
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
                        <TableCell
                          key={cell.id}
                          className="py-3 whitespace-nowrap text-sm text-gray-900"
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
      )}
    </div>
  );
}
