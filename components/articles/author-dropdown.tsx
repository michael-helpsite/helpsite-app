"use client";

import { useState, useMemo } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { ChevronDown, Check, Loader2, Search } from "lucide-react";
import { useTeamMembers } from "@/hooks/teams/useTeamMembers";
import { Label } from "@/components/ui/label";

type AuthorDropdownProps = {
  value?: number | string;
  onChange?: (id: string) => void;
};

export default function AuthorDropdown({
  value,
  onChange,
}: AuthorDropdownProps) {
  const { data: { users = [] } = {}, isLoading, isError } = useTeamMembers();
  const [search, setSearch] = useState("");

  const selectedUser = users.find((u: any) => u.id.toString() === value?.toString());

  const filteredUsers = useMemo(() => {
    return users.filter((user: any) => {
      const name = user.full_name?.toLowerCase() || "";
      const email = user.email?.toLowerCase() || "";
      return (
        name.includes(search.toLowerCase()) ||
        email.includes(search.toLowerCase())
      );
    });
  }, [search, users]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center">
        <Loader2 className="animate-spin h-6 w-6 text-muted-foreground" />
      </div>
    );
  }

  if (isError) {
    return <div>Error loading users</div>;
  }

  return (
    <div className="mt-4">
      <Label className="text-sm font-medium text-black">Author</Label>
      <DropdownMenu>
        <DropdownMenuTrigger className="mt-1 w-full h-10 px-3 flex items-center justify-between border rounded-md bg-white shadow-sm text-sm font-medium text-left focus:outline-none">
          <div className="flex items-center gap-2 truncate">
            <Avatar className="h-6 w-6 rounded-md">
              <AvatarImage
                src={selectedUser?.avatar_url}
                alt={selectedUser?.full_name}
              />
              <AvatarFallback className="text-xs bg-muted text-white">
                {(selectedUser?.full_name || selectedUser?.email || "U")
                  .slice(0, 2)
                  .toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <span className="truncate leading-tight">
              {selectedUser?.full_name ||
                selectedUser?.email ||
                "Select author"}
            </span>
          </div>
          <ChevronDown className="h-4 w-4 text-muted-foreground ml-1" />
        </DropdownMenuTrigger>

        <DropdownMenuContent
          className="min-w-[--radix-dropdown-menu-trigger-width] p-0"
          align="start"
        >
          {/* Search bar with icon */}
          <div className="relative p-2 pb-1">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
              <Search className="h-4 w-4" />
            </span>
            <Input
              placeholder="Search for team member"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-8 pl-9 text-sm placeholder:text-muted-foreground"
            />
          </div>

          {/* User list */}
          <div className="max-h-[300px] overflow-y-auto px-1 py-1">
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user: any) => (
                <DropdownMenuItem
                  key={user.id}
                  onClick={() => {
                    onChange?.(user.id);
                    setSearch("");
                  }}
                  className="flex items-center gap-2 px-2 py-1.5 cursor-pointer"
                >
                  <Avatar className="h-6 w-6 rounded-md">
                    <AvatarImage src={user.avatar_url} alt={user.full_name} />
                    <AvatarFallback className="text-xs bg-muted text-white">
                      {(user.full_name || user.email || "U")
                        .slice(0, 2)
                        .toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm leading-tight">
                    {user.full_name || user.email}
                  </span>
                  {value === user.id && (
                    <Check className="ml-auto h-4 w-4 text-muted-foreground" />
                  )}
                </DropdownMenuItem>
              ))
            ) : (
              <div className="px-3 py-2 text-sm text-muted-foreground">
                No users found.
              </div>
            )}
          </div>

          <DropdownMenuSeparator />
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
