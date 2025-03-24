"use client";

import { useMemo, useState } from "react";
import {
  ColumnDef,
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";
import { Mail, Pencil, Trash2, Lock, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { useRemoveTeamMember } from "@/hooks/teams/useRemoveTeamMember";
import ConfirmDialog from "@/components/ConfirmDialog";

export default function TeamPage() {
  const [editingRoleId, setEditingRoleId] = useState<number | null>(null);
  const { data: { users = [], roles = [] } = {}, isLoading } = useTeamMembers();
  const { mutate: removeUser } = useRemoveTeamMember();
  const [role, setRole] = useState("");

  const columns = useMemo<ColumnDef<any>[]>(
    () => [
      {
        header: "Name",
        accessorKey: "name",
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
              <div>
                <p className="text-sm font-medium text-[#18181B] truncate">
                  {user.full_name}
                </p>
                <p className="text-sm text-[#71717A] truncate">{user.email}</p>
                {user.is_you && (
                  <span className="text-white bg-[#09090B] text-xs font-semibold leading-4 rounded-full px-2 py-[2px] inline-block mt-1">
                    You 👍
                  </span>
                )}
              </div>
            </div>
          );
        },
      },
      {
        header: "2FA",
        accessorKey: "has_2fa",
        cell: ({ row }) =>
          row.original.has_2fa && <Lock className="text-[#71717A] w-4 h-4" />,
      },
      {
        header: "Role",
        accessorKey: "role",
        cell: ({ row }) => {
          const user = row.original;
          let isEditing = false;

          return isEditing ? (
            <div className="space-y-2">
              <Select
                name="user[custom_or_static_role_id]"
                defaultValue={user.role}
              >
                <SelectTrigger className="border border-[#E4E4E7] rounded-md w-full h-10">
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map(([groupLabel, items], groupIdx) => (
                    <SelectGroup key={groupIdx}>
                      <SelectLabel>{groupLabel}</SelectLabel>
                      {items.map(([label, val]) => (
                        <SelectItem key={val} value={val}>
                          {label}
                        </SelectItem>
                      ))}
                      {groupIdx < roles.length - 1 && <SelectSeparator />}
                    </SelectGroup>
                  ))}

                  <SelectSeparator />
                  <SelectItem
                    disabled
                    className="opacity-100 font-medium text-blue-600"
                    value="customize"
                  >
                    <a href="/roles">Customize roles →</a>
                  </SelectItem>
                </SelectContent>
              </Select>
              <Button
                size="sm"
                className="w-full bg-[#3B82F6] text-white rounded-md mt-2"
                onClick={() => {
                  isEditing = false;
                }}
              >
                <Check className="w-4 h-4 mr-1" /> Save Role
              </Button>
            </div>
          ) : (
            <div>
              <span className="text-sm text-[#71717A] truncate">
                {user.role}
              </span>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  isEditing = true;
                }}
              >
                <Pencil className="w-4 h-4" />
              </Button>
            </div>
          );
        },
      },
      {
        header: "Actions",
        id: "actions",
        cell: ({ row }) => (
          <div className="flex space-x-2 text-right">
            <ConfirmDialog
              title="Delete Article?"
              description={`Are you sure you want to delete "${row.original.email}"? This action cannot be undone.`}
              confirmText="Delete"
              cancelText="Cancel"
              onConfirm={() => removeUser(row.original.id)}
              // @ts-ignore
              triggerText={
                <Button
                  size="icon"
                  className="bg-[#DC2626] text-white hover:bg-red-700 shadow-none drop-shadow-none"
                >
                  <Trash2 className="h-4" />
                </Button>
              }
            />
          </div>
        ),
      },
    ],
    [removeUser],
  );

  const table = useReactTable({
    data: users,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="max-w-5xl space-y-10">
      <div>
        <h1 className="text-[18px] leading-[28px] font-medium text-[#18181B]">
          Invite teammate
        </h1>
        <p className="text-sm leading-[20px] text-[#71717A]">
          These are your unique company knowledge bases.
        </p>

        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div>
            <Label
              htmlFor="email"
              className="text-sm font-medium text-[#18181B]"
            >
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter teammate email"
              className="mt-2"
            />
          </div>

          <div>
            <Label
              htmlFor="role"
              className="text-sm font-medium text-[#18181B]"
            >
              Role
            </Label>
            <Select name="user[custom_or_static_role_id]">
              <SelectTrigger className="mt-2 border border-[#E4E4E7] rounded-md w-full h-10">
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                {roles.map(([groupLabel, items], groupIdx) => (
                  <SelectGroup key={groupIdx}>
                    <SelectLabel>{groupLabel}</SelectLabel>
                    {items.map(([label, val]) => (
                      <SelectItem key={val} value={val}>
                        {label}
                      </SelectItem>
                    ))}
                    {groupIdx < roles.length - 1 && <SelectSeparator />}
                  </SelectGroup>
                ))}

                <SelectSeparator />

                <SelectItem
                  disabled
                  className="opacity-100 font-medium text-blue-600"
                  value="customize"
                >
                  <a href="/roles">Customize roles →</a>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-end">
            <Button className="w-full bg-[#3B82F6] text-[#FAFAFA] rounded-md">
              <Mail className="w-4 h-4 mr-2" /> Invite
            </Button>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-[18px] leading-[28px] font-medium text-[#18181B]">
          Team members ({users.length})
        </h2>
        <p className="text-sm leading-[20px] text-[#71717A]">
          These are your unique company knowledge bases.
        </p>

        <div className="w-full border rounded-md overflow-hidden mt-8">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id} className="text-left">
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
        </div>
      </div>
    </div>
  );
}
