"use client";

import { Separator } from "@/components/ui/separator";
import { RoleForm } from "@/components/roles/RoleForm";

export default function NewRolePage() {
  return (
    <div className="max-w-4xl pace-y-6">
      <div className="space-y-2">
        <h1 className="text-[18px] leading-[28px] font-medium text-[#18181B]">
          New Role
        </h1>
        <p className="text-sm text-[#71717A] leading-[20px]">
          Create and manage custom roles to assign user permissions on a
          per-site basis. Learn more.
        </p>
      </div>

      <Separator />

      <RoleForm
        onSubmit={function (values: { name: string }): void {
          throw new Error("Function not implemented.");
        }}
      />
    </div>
  );
}
