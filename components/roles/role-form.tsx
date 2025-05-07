import { z } from "zod";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import SitePermissionsTable from "@/components/roles/site-permissions-table";
import { useCreateRole } from "@/hooks/roles/useCreateRole";
import { useUpdateRole } from "@/hooks/roles/useUpdateRole";
import { useRouter } from "next/navigation";
import { LoadingButton } from "@/components/loading-button";
import { Plus } from "lucide-react";
import { renderErrorList } from "@/lib/formatter";
import { ToastAction } from "@/components/ui/toast";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

const formSchema = z.object({
  name: z.string().min(1, "Role name is required"),
});

type FormValues = z.infer<typeof formSchema>;

interface RoleFormProps {
  defaultValues?: { id?: number; name: string };
  sitePermissions?: SitePermission[];
}

interface SitePermission {
  id: number;
  site_id: number;
  site_title: string;
  can_view: boolean;
  can_edit: boolean;
  public_url: string;
}

export function RoleForm({
  defaultValues,
  sitePermissions = [],
}: RoleFormProps) {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const router = useRouter();
  const [permissions, setPermissions] =
    useState<SitePermission[]>(sitePermissions);
  const { mutate: createRole, isPending: isCreating } = useCreateRole();
  const { mutate: updateRole, isPending: isUpdating } = useUpdateRole();

  const isLoading = isCreating || isUpdating;

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: defaultValues?.name || "" },
  });

  const onSubmit = (values: FormValues) => {
    const payload = {
      role: {
        name: values.name,
        site_permissions_attributes: permissions.map((p) => ({
          id: p?.id,
          site_id: p.site_id,
          can_view: p.can_view,
          can_edit: p.can_edit,
        })),
      },
    };

    if (defaultValues?.id) {
      updateRole(
        { id: defaultValues.id, ...payload },
        {
          onSuccess: () => {
            toast({
              title: "Role Updated",
              description: "Role was successfully updated.",
            });

            queryClient.refetchQueries({
              queryKey: ["roles"],
            });

            router.push("/settings/roles");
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
    } else {
      createRole(payload, {
        onSuccess: () => {
          toast({
            title: "Role Created",
            description: "Role was successfully created.",
          });

          queryClient.refetchQueries({
            queryKey: ["roles"],
          });

          router.push("/settings/roles");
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
    }
  };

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
        <SitePermissionsTable value={permissions} onChange={setPermissions} />
      )}

      <div className="pt-4 pb-2">
        <h3 className="text-[16px] leading-none font-medium text-[#18181B]">
          Users
        </h3>
        <p className="text-sm leading-[20px] text-[#71717A] mt-1">
          After this role is created, you&#39;ll be able to add users to it from
          the{" "}
          <a
            href="https://help.helpsite.com/articles/7915-user-permissions-roles"
            className="text-[#00F]"
            target="_blank"
          >
            Team
          </a>{" "}
          page.
        </p>
      </div>

      <LoadingButton
        type="submit"
        disabled={isLoading}
        className="bg-[#3B82F6] text-white hover:bg-blue-600 transition-colors"
      >
        {defaultValues?.name ? (
          "Update Role"
        ) : (
          <>
            <Plus className="w-4 h-4" />
            Create Role
          </>
        )}
      </LoadingButton>
    </form>
  );
}
