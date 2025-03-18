"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import FroalaEditorComponent from "./FroalaEditorComponent";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Fragment } from "react";
import { useSaveArticle } from "@/hooks/useSaveArticle";

// ✅ Define validation schema
const articleSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters long"),
  content: z.string().min(10, "Content is required"),
  status: z.enum(["draft", "published"]),
  visibility: z.enum(["public_visibility", "internal_visibility"]),
  category: z.string(),
  keywords: z.string().optional(),
});

interface ArticleFormProps {
  froala_key?: string;
  s3_upload_signature?: any;
  categories?: any[];
  siteId?: string | string[];
}

export default function ArticleForm({
  froala_key,
  s3_upload_signature,
  categories = [],
  siteId,
}: ArticleFormProps) {
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(articleSchema),
    defaultValues: {
      title: "",
      content: "",
      status: "draft",
      visibility: "public_visibility",
      category: "",
      keywords: "",
    },
  });

  const { mutate, isLoading } = useSaveArticle(siteId);

  const onSubmit = (data: any) => {
    mutate(data, {
      onSuccess: () => {
        console.log("Article saved successfully!");
        // router.push(`/sites/${siteId}/articles`);
      },
      onError: (error) => {
        console.error("Failed to save article", error);
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex gap-6 p-6">
      {/* Left Section */}
      <div className="flex-1 space-y-6">
        {/* Article Title */}
        <div>
          <Label className="text-[#18181B] text-sm font-medium leading-none">
            Article Title
          </Label>
          <Controller
            name="title"
            control={control}
            render={({ field }) => (
              <Input
                placeholder="E.g., 'How do I get started?' or 'Getting Started'"
                {...field}
                className="mt-2 border border-[#E4E4E7] bg-white rounded-md"
              />
            )}
          />
          {errors.title && (
            <p className="text-red-500 text-xs">{errors.title.message}</p>
          )}
        </div>

        {/* Froala Editor */}
        <div>
          <Label className="text-[#18181B] text-sm font-medium leading-none">
            Answer / Text
          </Label>
          <Controller
            name="content"
            control={control}
            render={({ field }) => (
              <FroalaEditorComponent
                value={field.value}
                onChange={field.onChange}
                froalaKey={froala_key}
                s3UploadSignature={s3_upload_signature}
              />
            )}
          />
          {errors.content && (
            <p className="text-red-500 text-xs">{errors.content.message}</p>
          )}
        </div>
      </div>

      {/* Right Section - Card */}
      <Card className="w-80 bg-white border border-[#E4E4E7] rounded-md p-4">
        <CardContent className="space-y-4">
          {/* Save Buttons */}
          <Button
            type="submit"
            className="w-full bg-[#3B82F6] text-white rounded-md"
          >
            {isLoading ? "Saving..." : "Save & Done"}
          </Button>

          {/* Status */}
          <div>
            <Label className="text-[#18181B] text-sm font-medium leading-none">
              Status
            </Label>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <RadioGroup {...field} className="mt-2 gap-4">
                  <Label className="flex items-center gap-2">
                    <RadioGroupItem value="draft" className="text-indigo-600" />
                    Draft
                  </Label>
                  <Label className="flex items-center gap-2">
                    <RadioGroupItem
                      value="published"
                      className="text-indigo-600"
                    />
                    Published
                  </Label>
                </RadioGroup>
              )}
            />
          </div>

          {/* Visibility */}
          <div>
            <Label className="text-[#18181B] text-sm font-medium leading-none">
              Visibility
            </Label>
            <Controller
              name="visibility"
              control={control}
              render={({ field }) => (
                <RadioGroup {...field} className="mt-2 gap-4">
                  <Label className="flex items-center gap-2">
                    <RadioGroupItem
                      value="public_visibility"
                      className="text-indigo-600"
                    />
                    Standard
                  </Label>
                  <Label className="flex items-center gap-2">
                    <RadioGroupItem
                      value="internal_visibility"
                      className="text-indigo-600"
                    />
                    Internal
                  </Label>
                </RadioGroup>
              )}
            />
          </div>

          {/* Category */}
          <div>
            <Label className="text-[#18181B] text-sm font-medium leading-none">
              Category
            </Label>
            <Controller
              name="category"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  onValueChange={(val) => field.onChange(val)}
                  className="mt-2"
                >
                  <SelectTrigger className="border border-[#E4E4E7] bg-white rounded-md">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <Fragment key={category.id}>
                        <SelectItem value={category.id.toString()}>
                          {category.title}
                        </SelectItem>
                        {category.subcategories?.map((sub) => (
                          <SelectItem key={sub.id} value={sub.id.toString()}>
                            - {sub.title}
                          </SelectItem>
                        ))}
                      </Fragment>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          {/* Keywords */}
          <div>
            <Label className="text-[#18181B] text-sm font-medium leading-none">
              Search Keywords (comma-separated)
            </Label>
            <Controller
              name="keywords"
              control={control}
              render={({ field }) => (
                <Textarea
                  placeholder="e.g., help, support, getting started"
                  {...field}
                  className="mt-2 border border-[#E4E4E7] bg-white rounded-md"
                />
              )}
            />
          </div>
        </CardContent>
      </Card>
    </form>
  );
}
