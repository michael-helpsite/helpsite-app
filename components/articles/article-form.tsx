"use client";

import { useState, useRef } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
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
import { useSaveArticle } from "@/hooks/useSaveArticle";
import { useRouter } from "next/navigation";
import AutoWriterModal from "@/components/articles/auto-writer-modal";
import { Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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
import "froala-editor/js/plugins/paragraph_format.min.js";
import FroalaEditor from "react-froala-wysiwyg";
import { useUnsavedChangesWarning } from "@/hooks/useUnsavedChangesWarning";
import Image from "next/image";
import React from "react";
import { useUpdateArticle } from "@/hooks/useUpdateArticle";
import ConfirmDialog from "@/components/confirm-dialog";
import { ToastAction } from "@/components/ui/toast";
import { renderErrorList } from "@/lib/formatter";
import { LoadingButton } from "@/components/loading-button";
import { useDeleteArticle } from "@/hooks/useDeleteArticle";
import { useQueryClient } from "@tanstack/react-query";

const articleSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters long"),
  text: z.string().min(10, "Answer / Text is required"),
  status: z.enum(["draft", "published"]),
  visibility: z.enum(["public_visibility", "internal_visibility"]),
  category: z.string(),
  keywords: z.string().optional(),
});

interface ArticleFormProps {
  froala_key?: string;
  s3UploadSignature?: any;
  categories?: any[];
  siteId?: string | string[];
  article?: any;
  articleId?: string | string[];
}

export default function ArticleForm({
  froala_key,
  s3UploadSignature,
  categories = [],
  siteId,
  article,
  articleId,
}: ArticleFormProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const router = useRouter();
  const [isAutoWriterOpen, setIsAutoWriterOpen] = useState(false);
  const editorRef = useRef(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [disableWarning, setDisableWarning] = useState(false);

  useUnsavedChangesWarning(hasUnsavedChanges, disableWarning);
  const [submitType, setSubmitType] = useState<"done" | "continue">("done");

  const froalaS3 = {
    region: "s3",
    bucket: s3UploadSignature.bucket,
    keyStart: s3UploadSignature.key_start,
    params: {
      acl: s3UploadSignature.acl,
      AWSAccessKeyId: s3UploadSignature.access_key,
      policy: s3UploadSignature.policy,
      signature: s3UploadSignature.signature,
    },
  };

  const froalaConfig = {
    key: froala_key,
    attribution: false,
    placeholderText: "Your answer or article text goes here...",
    heightMin: 380,
    charCounterMax: 5000,
    toolbarButtons: {
      moreText: {
        buttons: [
          "paragraphFormat", // enables heading dropdown
          "bold",
          "italic",
          "strikeThrough",
          "subscript",
          "superscript",
          "textColor",
          "backgroundColor",
          "clearFormatting",
        ],
        buttonsVisible: 3,
      },
      moreParagraph: {
        buttons: [
          "formatOL",
          "formatUL",
          "quote",
          "alignLeft",
          "alignCenter",
          "alignRight",
          "alignJustify",
          "outdent",
          "indent",
        ],
        buttonsVisible: 3,
      },
      moreRich: {
        buttons: [
          "insertLink",
          "insertImage",
          "insertVideo",
          "insertTable",
          "insertFile",
          "insertHR",
        ],
        buttonsVisible: 6,
      },
      moreMisc: {
        buttons: ["fullscreen", "print", "html"],
        align: "right",
        buttonsVisible: 3,
      },
    },
    // ✅ This part is critical to enable headings
    paragraphFormat: {
      N: "Normal",
      H1: "Heading 1",
      H2: "Heading 2",
      H3: "Heading 3",
      H4: "Heading 4",
      BLOCKQUOTE: "Quote",
      PRE: "Code",
    },
    imageUploadToS3: froalaS3,
    videoUploadToS3: froalaS3,
    fileUploadToS3: froalaS3,
    videoResponsive: true,
  };

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(articleSchema),
    defaultValues: {
      title: article?.title || "",
      text: article?.text || "",
      status: article?.status || "draft",
      visibility: article?.visibility || "public_visibility",
      category: article?.category || "",
      keywords: article?.keywords || "",
    },
  });

  const { mutate, isPending } = useSaveArticle(siteId);
  const { mutate: mutateUpdate } = useUpdateArticle(siteId, articleId);
  const { mutate: mutateDelete } = useDeleteArticle(siteId);

  const handleDelete = (articleId: any) => {
    mutateDelete(articleId, {
      onSuccess: () => {
        toast({
          title: "Article deleted successfully",
          description: "Article was successfully deleted.",
        });

        queryClient.refetchQueries({
          queryKey: ["articles", siteId],
        });
        router.push(`/sites/${siteId}/articles`);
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
  };

  const onSubmit = (data: any) => {
    if (articleId) {
      mutateUpdate(data, {
        onSuccess: () => {
          toast({
            title: "Article updated",
            description: "Article was successfully updated.",
          });

          if (submitType == "done") {
            setDisableWarning(true);
            router.push(`/sites/${siteId}/articles`);
          }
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
    } else {
      mutate(data, {
        onSuccess: (result: any) => {
          toast({
            title: "Article created",
            description: "Article was successfully created.",
          });

          setDisableWarning(true);
          const basePath = `/sites/${siteId}/articles`;
          const targetPath =
            submitType === "done" ? basePath : `${basePath}/${result.id}/edit`;

          router.push(targetPath);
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

  // @ts-ignore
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

        <div>
          <div className="flex justify-between">
            <Label className="text-[#18181B] text-sm font-medium leading-none">
              Answer / Text
            </Label>
            <div className="ml-4">
              <Button
                variant="outline"
                type="button"
                className="flex items-center gap-2 border-none border-green-500 text-green-500 hover:bg-white font-semibold text-sm leading-[20px] px-0 py-2 rounded-md"
                onClick={() => setIsAutoWriterOpen(true)}
              >
                <Image
                  src="/images/icons/ai-generate-text.svg"
                  alt="HelpSite Logo"
                  width={16}
                  height={16}
                />
                Auto-Write Article (Beta)
              </Button>
            </div>
          </div>
          <Controller
            name="text"
            control={control}
            render={({ field }) => (
              <FroalaEditor
                tag="textarea"
                model={field.value}
                config={{
                  ...froalaConfig,
                  events: {
                    initialized: function () {
                      // @ts-ignore
                      editorRef.current = this;
                      setHasUnsavedChanges(false);
                    },
                    contentChanged: function () {
                      // @ts-ignore
                      setValue("text", this.html.get());
                      setHasUnsavedChanges(true);
                    },
                  },
                }}
                onModelChange={(newContent: any) => {
                  field.onChange(newContent);
                  setHasUnsavedChanges(true);
                }}
              />
            )}
          />
          {errors.text && (
            <p className="text-red-500 text-xs">{errors.text.message}</p>
          )}
        </div>
      </div>

      {/* Right Section - Card */}
      <Card className="w-80 bg-[#FAFAFA] border border-[#E4E4E7] rounded-md p-[16px] shadow-none">
        <CardContent className="space-y-4">
          <LoadingButton
            type="submit"
            className="w-full bg-white text-[#18181B] rounded-md"
            onClick={() => setSubmitType("continue")}
            loading={isPending}
          >
            Save & continue editing
          </LoadingButton>

          <LoadingButton
            type="submit"
            className="w-full bg-[#3B82F6] text-white rounded-md"
            onClick={() => setSubmitType("done")}
            loading={isPending}
          >
            Save & Done
          </LoadingButton>

          <div>
            <Label className="text-[#18181B] text-sm font-medium leading-none">
              Status
            </Label>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <RadioGroup
                  onValueChange={field.onChange}
                  value={field.value}
                  className="mt-2 gap-4 flex justify-between"
                >
                  <div className="flex items-center gap-2">
                    <RadioGroupItem
                      id="status-draft"
                      value="draft"
                      className="text-indigo-500 border-indigo-500 [&_svg]:fill-indigo-500"
                    />
                    <Label htmlFor="status-draft">Draft</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem
                      id="status-published"
                      value="published"
                      className="text-indigo-500 border-indigo-500 [&_svg]:fill-indigo-500"
                    />
                    <Label htmlFor="status-published">Published</Label>
                  </div>
                </RadioGroup>
              )}
            />
          </div>

          <div>
            <Label className="text-[#18181B] text-sm font-medium leading-none">
              Visibility
            </Label>
            <Controller
              name="visibility"
              control={control}
              render={({ field }) => (
                <RadioGroup
                  onValueChange={field.onChange}
                  value={field.value}
                  className="mt-2 gap-4 flex justify-between"
                >
                  <div className="flex items-center gap-2">
                    <RadioGroupItem
                      id="visibility-public"
                      value="public_visibility"
                      className="text-indigo-500 border-indigo-500 [&_svg]:fill-indigo-500"
                    />
                    <Label htmlFor="visibility-public">Standard</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem
                      id="visibility-internal"
                      value="internal_visibility"
                      className="text-indigo-500 border-indigo-500 [&_svg]:fill-indigo-500"
                    />
                    <Label htmlFor="visibility-internal">Internal</Label>
                  </div>
                </RadioGroup>
              )}
            />
          </div>

          {/* Category */}
          <div className="mt-2">
            <Label className="text-[#18181B] text-sm font-medium leading-none">
              Category
            </Label>
            <Controller
              name="category"
              control={control}
              render={({ field: { value, onChange } }) => (
                <Select value={value} onValueChange={onChange}>
                  <SelectTrigger className="border border-[#E4E4E7] bg-white rounded-md mt-2">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <React.Fragment key={`parent-${category.id}`}>
                        <SelectItem value={category.id.toString()}>
                          {category.title}
                        </SelectItem>

                        {category.subcategories?.map((sub: any) => (
                          <SelectItem
                            key={`sub-${sub.id}`}
                            value={sub.id.toString()}
                          >
                            - {sub.title}
                          </SelectItem>
                        ))}
                      </React.Fragment>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          {/* Keywords */}
          <div className="mt-2">
            <Label className="text-[#18181B] text-sm font-medium leading-none">
              Search Keywords (comma-separated)
            </Label>
            <Controller
              name="keywords"
              control={control}
              render={({ field }) => (
                <Textarea
                  {...field}
                  rows={3}
                  className="mt-2 border border-[#E4E4E7] bg-white rounded-md"
                  placeholder="keyword 1, keyword 2, ..."
                />
              )}
            />
          </div>

          {article && (
            <div className="space-y-4 pt-4">
              {/* Metadata */}
              <div className="text-[12px] leading-[16px] font-medium text-[#71717A] space-y-2">
                <p>
                  Created: {new Date(article.created_at).toLocaleDateString()}{" "}
                  by{" "}
                  <span className="text-[#71717A] font-medium">
                    {article.created_by?.full_name}
                  </span>
                </p>
                <p>
                  Updated: {new Date(article.updated_at).toLocaleDateString()}{" "}
                  by{" "}
                  <span className="text-[#71717A] font-medium">
                    {article.updated_by?.full_name}
                  </span>
                </p>
              </div>

              {/* Delete Button */}
              <div className="pb-4">
                <ConfirmDialog
                  title="Delete Article?"
                  description={`Are you sure you want to delete "${article.title}"? This action cannot be undone.`}
                  confirmText="Delete"
                  cancelText="Cancel"
                  // @ts-ignore
                  onConfirm={() => handleDelete(article.id)}
                  // @ts-ignore
                  triggerText={
                    <Button className="bg-[#FAFAFA] text-[#DC2626] shadow-none drop-shadow-none mt-4">
                      <Trash2 className="h-4" /> Delete Article
                    </Button>
                  }
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {isAutoWriterOpen && (
        <AutoWriterModal
          // @ts-ignore
          siteId={siteId}
          isOpen={isAutoWriterOpen}
          onClose={() => setIsAutoWriterOpen(false)}
          setDraftContent={(content: string) => {
            // @ts-ignore
            editorRef.current.html.insert(content);
          }}
        />
      )}
    </form>
  );
}
