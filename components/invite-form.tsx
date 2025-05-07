import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";
import { Send } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { useInviteUser } from "@/hooks/teams/useInviteUser";
import { LoadingButton } from "@/components/loading-button";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { ToastAction } from "@/components/ui/toast";
import { renderErrorList } from "@/lib/formatter";
import { useRouter } from "next/navigation";
import { getSession } from "next-auth/react";

const formSchema = z.object({
  email: z.string().email("Invalid email address"),
  role: z.string().min(1, "Role is required"),
});

type FormValues = z.infer<typeof formSchema>;

interface InviteFormProps {
  roles?: any[];
}

export default function InviteForm({ roles }: InviteFormProps) {
  const { toast } = useToast();
  const router = useRouter();
  const queryClient = useQueryClient();

  const {
    control,
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      role: "",
    },
  });

  const { mutate: inviteUser, isPending } = useInviteUser();

  const onSubmit = async (data: FormValues) => {
    const session = await getSession();
    inviteUser(
      {
        ...data,
        // @ts-ignore
        account_id: session?.account_id,
      },
      {
        onSuccess: () => {
          toast({
            title: "Invitation successfully",
            description: `An invitation email has been sent to ${data.email}.`,
          });
          reset();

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

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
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
              {...register("email")}
            />
            {errors.email && (
              <p className="text-sm text-red-500 mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <Label
              htmlFor="role"
              className="text-sm font-medium text-[#18181B]"
            >
              Role
            </Label>
            <Controller
              name="role"
              control={control}
              render={({ field }) => (
                <Select
                  onValueChange={(val) => {
                    if (val === "customize") {
                      router.push("/settings/roles");
                      return;
                    }

                    field.onChange(val);
                  }}
                  value={field.value}
                >
                  <SelectTrigger className="mt-2 border border-[#E4E4E7] rounded-md w-full h-10">
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    {roles &&
                      roles.map(([groupLabel, items], groupIdx) => (
                        <SelectGroup key={groupIdx}>
                          <SelectLabel>{groupLabel}</SelectLabel>
                          {items.map(
                            ([
                              // @ts-ignore
                              label,
                              // @ts-ignore
                              val,
                            ]) => (
                              <SelectItem key={val} value={val}>
                                {label}
                              </SelectItem>
                            ),
                          )}
                          {groupIdx < roles.length - 1 && <SelectSeparator />}
                        </SelectGroup>
                      ))}

                    <SelectSeparator />

                    <SelectItem
                      value="customize"
                      className="opacity-100 font-medium text-blue-600 cursor-pointer"
                    >
                      Customize roles →
                    </SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
            {errors.role && (
              <p className="text-sm text-red-500 mt-1">{errors.role.message}</p>
            )}
          </div>

          <div className="flex items-end">
            <LoadingButton
              type="submit"
              loading={isPending}
              className="bg-[#3B82F6] text-[#FAFAFA] rounded-md hover:bg-blue-600 transition-colors"
            >
              Invite <Send className="w-4 h-4 mr-2" />
            </LoadingButton>
          </div>
        </div>
      </form>
    </>
  );
}
