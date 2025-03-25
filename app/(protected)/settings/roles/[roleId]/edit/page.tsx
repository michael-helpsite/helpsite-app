"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Separator } from "@/components/ui/separator";
import { RoleForm } from "@/components/roles/RoleForm";
import { useGetRole } from "@/hooks/roles/useGetRole"; // <-- you'll need this hook

export default function EditRolePage() {
  const { roleId } = useParams();
  const [roleData, setRoleData] = useState<{ name: string } | null>(null);
  const { data, isLoading } = useGetRole(Number(roleId));
  const { role, site_permissions } = useGetRole(Number(roleId)).data ?? {};

  useEffect(() => {
    if (role) {
      setRoleData({ name: role.name });
    }
  }, [role]);

  if (isLoading || !role) {
    return <p className="text-sm text-muted-foreground">Loading role...</p>;
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-[18px] leading-[28px] font-medium text-[#18181B]">
          Edit Role
        </h1>
        <p className="text-sm text-[#71717A] leading-[20px]">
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

      <Separator />

      {role && (
        <RoleForm defaultValues={role} sitePermissions={site_permissions} />
      )}
    </div>
  );
}
