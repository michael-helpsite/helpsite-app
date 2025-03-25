"use client";

import { RoleForm } from "@/components/roles/RoleForm";
import { useNewRole } from "@/hooks/roles/useNewRole";

export default function NewRolePage() {
  const { data: sitePermissions, isLoading } = useNewRole();

  return (
    <div className="max-w-4xl pace-y-6 mb-4">
      <div className="space-y-2">
        <h1 className="text-[18px] leading-[28px] font-medium text-[#18181B]">
          New Role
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

      {!isLoading && sitePermissions && (
        <RoleForm
          sitePermissions={sitePermissions.data}
          onSubmit={function (values: { name: string }): void {
            throw new Error("Function not implemented.");
          }}
        />
      )}
    </div>
  );
}
