"use client";

import * as React from "react";
import { useEffect } from "react";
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
import { useUpdateCategory } from "@/hooks/categories/useUpdateCategory";
import { useToast } from "@/hooks/use-toast";
import { ToastAction } from "@/components/ui/toast";
import { renderErrorList } from "@/lib/formatter";
import { useQueryClient } from "@tanstack/react-query";

const formSchema = z.object({
  title: z.string().min(1, { message: "Title is required." }),
  row_order_position: z.number().optional(),
  parent_id: z.number().nullable().optional(),
});

type CategoryFormData = z.infer<typeof formSchema>;

interface CategoryFormProps {
  siteId: any;
  categories?: any;
  parentId?: number | null;
  defaultValues?: { id: number; title: string; parent_id?: number | null };
  onSuccess?: (result?: any) => void;
}

export function CategoryForm({
  siteId,
  categories = [],
  parentId,
  defaultValues,
  onSuccess,
}: CategoryFormProps) {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { mutate: createCategory, isPending: isCreating } =
    useCreateCategory(siteId);
  const { mutate: updateCategory, isPending: isUpdating } =
    useUpdateCategory(siteId);

  const form = useForm<CategoryFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: defaultValues?.title ?? "",
      parent_id: defaultValues?.parent_id ?? parentId ?? undefined,
    },
  });

  useEffect(() => {
    if (!defaultValues?.parent_id && parentId !== undefined) {
      // @ts-ignore
      form.setValue("parent_id", parentId);
    }
  }, [parentId, form, defaultValues]);

  const onSubmit = (data: CategoryFormData) => {
    const payload = {
      ...data,
      parent_id: data.parent_id === null ? undefined : data.parent_id,
    };

    if (defaultValues?.id) {
      updateCategory(
        { id: defaultValues.id, category: payload },
        {
          onSuccess: (result: any) => {
            toast({
              title: "Category Updated",
              description: "Category was successfully updated.",
            });
            queryClient.refetchQueries({ queryKey: ["categories", siteId] });
            queryClient.refetchQueries({
              queryKey: ["category", defaultValues.id],
            });
            onSuccess?.(result);
          },
          onError: (error) => {
            // @ts-ignore
            const { errors } = error?.response?.data || {};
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
      createCategory(
        { category: payload },
        {
          onSuccess: (result: any) => {
            toast({
              title: "Category Created",
              description: "Category was successfully created.",
            });
            queryClient.refetchQueries({ queryKey: ["categories", siteId] });
            queryClient.refetchQueries({
              queryKey: ["ordered_categories", siteId],
            });
            onSuccess?.(result);
          },
          onError: (error) => {
            // @ts-ignore
            const { errors } = error?.response?.data || {};
            toast({
              title: "Something went wrong",
              description: renderErrorList(errors),
              variant: "destructive",
              action: <ToastAction altText="Try again">Try again</ToastAction>,
            });
          },
        },
      );
    }
  };

  // Recursively render categories with visual indentation
  const renderCategoryOptions = (
    categories: any[],
    depth: number = 0,
  ): React.ReactNode[] => {
    return categories.flatMap((category) => {
      const indent = "— ".repeat(depth);
      const currentItem = (
        <SelectItem key={category.id} value={category.id.toString()}>
          {indent}
          {category.title}
        </SelectItem>
      );
      const children = category.subcategories?.length
        ? renderCategoryOptions(category.subcategories, depth + 1)
        : [];
      return [currentItem, ...children];
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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

        <FormField
          control={form.control}
          name="parent_id"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Parent Category</FormLabel>
              <Select
                onValueChange={(val) => {
                  field.onChange(val === "null" ? null : Number(val));
                }}
                value={
                  field.value !== null && field.value !== undefined
                    ? String(field.value)
                    : "null"
                }
              >
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select parent (optional)" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="null">None</SelectItem>
                  {renderCategoryOptions(categories)}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex gap-4">
          <Button
            variant="outline"
            type="button"
            onClick={() => {
              onSuccess?.();
            }}
          >
            Close
          </Button>
          <LoadingButton
            type="submit"
            className="bg-[#3B82F6] text-white rounded-md hover:bg-[#2563EB] transition-colors focus:outline-none focus:ring-2 focus:ring-blue-300"
            loading={isCreating || isUpdating}
          >
            Save changes
          </LoadingButton>
        </div>
      </form>
    </Form>
  );
}
