"use client";

import { useParams } from "next/navigation";
import { Separator } from "@/components/ui/separator";
import { RoleForm } from "@/components/roles/role-form";
import { useGetRole } from "@/hooks/roles/useGetRole";
import { Loader2Icon } from "lucide-react";

export default function EditRolePage() {
  const { roleId } = useParams();
  const { data, isLoading } = useGetRole(Number(roleId));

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
            className="text-[#00F]"
          >
            Learn more.
          </a>
        </p>
      </div>

      <Separator />

      {isLoading ? (
        <Loader2Icon className="animate-spin" />
      ) : (
        <RoleForm
          defaultValues={data.role}
          sitePermissions={data.site_permissions}
        />
      )}
    </div>
  );
}
