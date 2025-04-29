"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LoadingButton } from "@/components/loading-button";
import { useCreateCategory } from "@/hooks/categories/useCreateCategory";
import { useToast } from "@/hooks/use-toast";
import { ToastAction } from "@/components/ui/toast";
import { renderErrorList } from "@/lib/formatter";
import { useQueryClient } from "@tanstack/react-query";

const formSchema = z.object({
  title: z.string().min(1, { message: "Title is required." }),
  row_order_position: z
    .number({ invalid_type_error: "Must be a number" })
    .optional(),
  parent_id: z.number({ invalid_type_error: "Must be a number" }).optional(),
});

type CategoryFormData = z.infer<typeof formSchema>;

interface CategoryFormProps {
  siteId: any;
  categories?: { id: number; title: string }[];
  parentId?: number | null; // 🆕 ADD THIS
  onSuccess?: () => void;
}

export function CategoryForm({
  siteId,
  categories = [],
  parentId,
  onSuccess,
}: CategoryFormProps) {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { mutate: createCategory, isPending } = useCreateCategory(siteId);

  const form = useForm<CategoryFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      parent_id: parentId ?? undefined, // 🆕 Set parent preselected
    },
  });

  const onSubmit = (data: CategoryFormData) => {
    createCategory(
      { category: data },
      {
        onSuccess: () => {
          toast({
            title: "Category Created",
            description: "Category was successfully created.",
          });
          queryClient.invalidateQueries({
            queryKey: ["categories", siteId],
          });
          onSuccess?.(); // 🆕 Close after success
        },
        onError: (error) => {
          // @ts-ignore
          const { errors } = error?.response?.data || {};
          toast({
            title: "Something went wrong",
            description:
              Array.isArray(errors) && errors.length > 0
                ? renderErrorList(errors)
                : "Error",
            variant: "destructive",
            action: <ToastAction altText="Try again">Try again</ToastAction>,
          });
        },
      },
    );
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* Title Field */}
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="Enter title" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Parent Category Field */}
        <FormField
          control={form.control}
          name="parent_id"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Parent Category</FormLabel>
              <Select
                onValueChange={(val) =>
                  field.onChange(val === "null" ? undefined : Number(val))
                }
                value={field.value !== undefined ? String(field.value) : "null"} // 🆕 Correct default
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select parent (optional)" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="null">None</SelectItem>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id.toString()}>
                      {cat.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Buttons */}
        <div className="flex gap-4">
          <Button
            variant="outline"
            type="button"
            onClick={() => {
              onSuccess?.(); // 🆕 Close if manually clicking "Close"
            }}
          >
            Close
          </Button>
          <LoadingButton
            type="submit"
            className="bg-[#3B82F6] text-white rounded-md"
            loading={isPending}
          >
            Save changes
          </LoadingButton>
        </div>
      </form>
    </Form>
  );
}
