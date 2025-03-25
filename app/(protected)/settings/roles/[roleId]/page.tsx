"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Separator } from "@/components/ui/separator";
import { RoleForm } from "@/components/roles/RoleForm";
import { useGetRole } from "@/hooks/roles/useGetRole"; // <-- you'll need this hook

export default function EditRolePage() {
  const { role_id } = useParams();
  const [roleData, setRoleData] = useState<{ name: string } | null>(null);

  const { data, isLoading } = useGetRole(Number(role_id)); // Assume this fetches role by ID

  useEffect(() => {
    if (data) {
      setRoleData({ name: data.name });
    }
  }, [data]);

  if (isLoading || !roleData) {
    return <p className="text-sm text-muted-foreground">Loading role...</p>;
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-[18px] leading-[28px] font-medium text-[#18181B]">
          Edit Role
        </h1>
        <p className="text-sm text-[#71717A] leading-[20px]">
          Update this custom role’s name or permissions. Changes will take
          effect immediately.
        </p>
      </div>

      <Separator />

      <RoleForm
        defaultValues={roleData}
        onSubmit={(values) => {
          console.log("Submit updated role values:", values);
          // Add update logic here
        }}
      />
    </div>
  );
}
