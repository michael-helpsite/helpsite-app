"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

import "froala-editor/css/froala_style.min.css";
import "froala-editor/css/froala_editor.pkgd.min.css";
import "froala-editor/js/plugins/align.min.js";
import "froala-editor/js/plugins/char_counter.min.js";

// Lazy load FroalaEditor for Next.js
const FroalaEditorComponent = dynamic(() => import("react-froala-wysiwyg"), {
  ssr: false,
});

// Validation schema
const articleSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters long"),
  content: z.string().min(10, "Content is required"),
  status: z.enum(["draft", "published"]),
  visibility: z.enum(["standard", "internal"]),
  category: z.string(),
  keywords: z.string().optional(),
});

export default function ArticleForm() {
  const [content, setContent] = useState("");
  const { register, handleSubmit, setValue, watch } = useForm({
    resolver: zodResolver(articleSchema),
    defaultValues: {
      title: "",
      content: "",
      status: "draft",
      visibility: "standard",
      category: "",
      keywords: "",
    },
  });

  const options = {
    toolbarButtons: [
      "bold",
      "italic",
      "underline",
      "alignRight",
      "alignCenter",
      "alignLeft",
      "outdent",
      "indent",
      "undo",
      "redo",
      "clearFormatting",
      "selectAll",
    ],
    pluginsEnabled: ["align", "charCounter"],
    charCounterMax: 140,
  };

  const onSubmit = (data: any) => {
    console.log("Form Submitted", data);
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
          <Input
            placeholder="E.g., “How do I get started?” or “Getting Started”"
            {...register("title")}
            className="mt-2 border border-[#E4E4E7] bg-white rounded-md"
          />
        </div>

        {/* Answer / Froala Editor */}
        <div>
          <Label className="text-[#18181B] text-sm font-medium leading-none">
            Answer / Text
          </Label>
          <div className="mt-2 border border-[#E4E4E7] bg-white rounded-md">
            <FroalaEditorComponent
              tag="textarea"
              model={content}
              config={options}
              onModelChange={(newContent) => {
                setContent(newContent);
                setValue("content", newContent);
              }}
            />
          </div>
        </div>
      </div>

      {/* Right Section - Card */}
      <Card className="w-80 bg-white border border-[#E4E4E7] rounded-md p-4">
        <CardContent className="space-y-4">
          <Button
            type="button"
            variant="outline"
            className="flex-1 bg-white text-[#18181B] border border-[#E4E4E7] rounded-md  w-full"
          >
            Save & Continue Editing
          </Button>
          <Button
            type="submit"
            className="flex-1 bg-[#3B82F6] text-white rounded-md w-full"
          >
            Save & Done
          </Button>

          {/* Status */}
          <div>
            <Label className="text-[#18181B] text-sm font-medium leading-none">
              Status
            </Label>
            <RadioGroup
              defaultValue="draft"
              onValueChange={(val) => setValue("status", val)}
              className="mt-2 gap-4"
            >
              <Label className="flex items-center gap-2">
                <RadioGroupItem value="draft" className="text-indigo-600" />
                Draft
              </Label>
              <Label className="flex items-center gap-2">
                <RadioGroupItem value="published" className="text-indigo-600" />
                Published
              </Label>
            </RadioGroup>
          </div>

          {/* Visibility */}
          <div>
            <Label className="text-[#18181B] text-sm font-medium leading-none">
              Visibility
            </Label>
            <RadioGroup
              defaultValue="standard"
              onValueChange={(val) => setValue("visibility", val)}
              className="mt-2 gap-4"
            >
              <Label className="flex items-center gap-2">
                <RadioGroupItem value="standard" className="text-indigo-600" />
                Standard
              </Label>
              <Label className="flex items-center gap-2">
                <RadioGroupItem value="internal" className="text-indigo-600" />
                Internal
              </Label>
            </RadioGroup>
          </div>

          {/* Category */}
          <div>
            <Label className="text-[#18181B] text-sm font-medium leading-none">
              Category
            </Label>
            <Select
              onValueChange={(val) => setValue("category", val)}
              className="mt-2"
            >
              <SelectTrigger className="border border-[#E4E4E7] bg-white rounded-md">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="category1">Category 1</SelectItem>
                <SelectItem value="category2">Category 2</SelectItem>
                <SelectItem value="category3">Category 3</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Keywords */}
          <div>
            <Label className="text-[#18181B] text-sm font-medium leading-none">
              Search Keywords (comma-separated)
            </Label>
            <Textarea
              placeholder="e.g., help, support, getting started"
              {...register("keywords")}
              className="mt-2 border border-[#E4E4E7] bg-white rounded-md"
            />
          </div>
        </CardContent>
      </Card>
    </form>
  );
}
