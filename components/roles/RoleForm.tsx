import { z } from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import SitePermissionsTable from "@/components/roles/SitePermissionsTable";

const formSchema = z.object({
  name: z.string().min(1, "Role name is required"),
});

type FormValues = z.infer<typeof formSchema>;

interface RoleFormProps {
  onSubmit: (values: FormValues) => void;
  isLoading?: boolean;
  defaultValues?: { name: string };
  sitePermissions?: T;
}

export function RoleForm({
  onSubmit,
  isLoading,
  defaultValues,
  sitePermissions,
}: RoleFormProps) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "" },
  });

  console.log(sitePermissions);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-6">
      <div className="mb-6">
        <Label htmlFor="name" className="text-sm font-medium text-[#18181B]">
          Name
        </Label>
        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <Input id="name" className="mt-2" {...field} />
          )}
        />
        {errors.name && (
          <p className="text-sm text-red-500 mt-1">{errors.name.message}</p>
        )}
      </div>

      <Separator />

      <div className="py-3">
        <h3 className="text-[16px] leading-none font-medium text-[#18181B]">
          Site Permissions
        </h3>
        <p className="text-sm leading-[20px] text-[#71717A] mt-1">
          Control which sites users assigned to this role will have access to
          view or edit.
        </p>
      </div>

      {sitePermissions && (
        <SitePermissionsTable initialData={sitePermissions} />
      )}

      <div className="mt-6">
        <h3 className="text-[16px] leading-none font-medium text-[#18181B]">
          Users
        </h3>
        <p className="text-sm leading-[20px] text-[#71717A] mt-1">
          After this role is created, you'll be able to add users to it from the
          Team page.
        </p>
      </div>

      <Button
        type="submit"
        disabled={isLoading}
        className="bg-[#3B82F6] text-white"
      >
        {isLoading ? "Saving..." : "Create Role"}
      </Button>
    </form>
  );
}
