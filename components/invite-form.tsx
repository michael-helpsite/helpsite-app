import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";
import { Send } from "lucide-react";
import { useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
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
import { Alert, AlertTitle } from "@/components/ui/alert";

const formSchema = z.object({
  email: z.string().email("Invalid email address"),
  role: z.string().min(1, "Role is required"),
});

type FormValues = z.infer<typeof formSchema>;

interface InviteFormProps {
  roles?: any[];
}

export default function InviteForm({ roles }: InviteFormProps) {
  const [successMessage, setSuccessMessage] = useState("");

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

  // @ts-ignore
  const { mutate: inviteUser, isLoading } = useInviteUser();

  const onSubmit = (data: FormValues) => {
    inviteUser(data, {
      onSuccess: () => {
        setSuccessMessage(
          `An invitation email has been sent to ${data.email}.`,
        );
        reset();
      },
    });
  };

  return (
    <>
      {successMessage && (
        <Alert
          variant="default"
          className="mt-4 border-green-600 bg-green-50 text-green-700"
        >
          <AlertTitle className="font-medium">{successMessage}</AlertTitle>
        </Alert>
      )}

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
                <Select onValueChange={field.onChange} value={field.value}>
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
                      disabled
                      className="opacity-100 font-medium text-blue-600"
                      value="customize"
                    >
                      <a href="/roles">Customize roles →</a>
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
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-[#3B82F6] text-[#FAFAFA] rounded-md"
            >
              <Send className="w-4 h-4 mr-2" /> Invite
            </Button>
          </div>
        </div>
      </form>
    </>
  );
}
