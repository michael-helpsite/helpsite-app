"use client";

import { useState, useEffect } from "react";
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

// Import required Froala CSS & Plugins
import "froala-editor/css/froala_style.min.css";
import "froala-editor/css/froala_editor.pkgd.min.css";
import "froala-editor/js/plugins/align.min.js";
import "froala-editor/js/plugins/code_view.min.js";
import "froala-editor/js/plugins/colors.min.js";
import "froala-editor/js/plugins/file.min.js";
import "froala-editor/js/plugins/font_family.min.js";
import "froala-editor/js/plugins/font_size.min.js";
import "froala-editor/js/plugins/fullscreen.min.js";
import "froala-editor/js/plugins/image.min.js";
import "froala-editor/js/plugins/link.min.js";
import "froala-editor/js/plugins/lists.min.js";
import "froala-editor/js/plugins/paragraph_format.min.js";
import "froala-editor/js/plugins/paragraph_style.min.js";
import "froala-editor/js/plugins/table.min.js";
import "froala-editor/js/plugins/video.min.js";
import "froala-editor/js/plugins/word_paste.min.js";

// Lazy load Froala Editor for Next.js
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

interface ArticleFormProps {
  froala_key?: any;
  s3_upload_signature?: any;
}

export default function ArticleForm({
  froala_key,
  s3_upload_signature,
}: ArticleFormProps) {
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

  const froalaS3 = {
    region: 's3',
    bucket: s3_upload_signature.bucket,
    keyStart: s3_upload_signature.key_start,
    params: {
      acl: s3_upload_signature.acl, // ACL according to Amazon Documentation.
      AWSAccessKeyId: s3_upload_signature.access_key, // Access Key from Amazon.
      policy: s3_upload_signature.policy, // Policy string computed in the backend.
      signature: s3_upload_signature.signature, // Signature computed in the backend.
    }
  };

  // Froala Editor Config
  const froalaConfig = {
    key: froala_key,
    attribution: false,
    placeholderText: "Start typing...",
    heightMin: 300,
    charCounterMax: 5000,
    toolbarButtons: {
      moreText: {
        buttons: [
          "bold",
          "italic",
          "underline",
          "strikeThrough",
          "textColor",
          "backgroundColor",
          "clearFormatting",
        ],
        buttonsVisible: 4,
      },
      moreParagraph: {
        buttons: [
          "alignLeft",
          "alignCenter",
          "alignRight",
          "formatOL",
          "formatUL",
          "quote",
        ],
        buttonsVisible: 4,
      },
      moreRich: {
        buttons: ["insertLink", "insertImage", "insertVideo", "insertTable"],
        buttonsVisible: 4,
      },
      moreMisc: {
        buttons: ["fullscreen", "codeView", "html"],
        align: "right",
        buttonsVisible: 2,
      },
    },
    imageUploadToS3: froalaS3,
    videoUploadToS3: froalaS3,
    fileUploadToS3: froalaS3,
    videoResponsive: true,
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
            placeholder="E.g., 'How do I get started?' or 'Getting Started'"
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
              config={froalaConfig}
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
