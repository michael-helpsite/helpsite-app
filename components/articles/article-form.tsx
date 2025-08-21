"use client";

import { useState, useRef, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useSaveArticle } from "@/hooks/useSaveArticle";
import { useRouter } from "next/navigation";
import AutoWriterModal from "@/components/articles/auto-writer-modal";
import { ExternalLink, Trash2, SquarePen, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import AuthorDropdown from "@/components/articles/author-dropdown";
import { ArticleRequestModal } from "@/components/articles/article-request-modal";
import CategorySelect from "@/components/category-select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import dynamic from "next/dynamic";

const TextEditor = dynamic(
  () => import("@/components/articles/froala-editor"),
  {
    ssr: false,
  },
);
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
import { useRollbar } from "@rollbar/react";
import { VersionHistorySheet } from "@/components/articles/version-history-modal";
import { useSession } from "next-auth/react";
import { useGetAccountPlan } from "@/hooks/accounts/useGetAccountPlan";
import { useUser } from "@/hooks/users/useUser";

/** Local-time formatter used by the tooltip/popover */
const formatLocal = (
  d: string | number | Date | undefined,
  withSeconds = false,
  tz?: string | null,
) => {
  if (!d) return "";
  const date = new Date(d);

  const datePart = new Intl.DateTimeFormat("en-US", {
    timeZone: tz || undefined, // ← use user timezone if provided
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(date);

  const timePart = new Intl.DateTimeFormat("en-US", {
    timeZone: tz || undefined, // ← use user timezone if provided
    hour: "2-digit",
    minute: "2-digit",
    second: withSeconds ? "2-digit" : undefined,
    hour12: true,
  }).format(date);

  return `${datePart}, ${timePart}`;
};

const articleSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters long"),
  text: z.string().min(10, "Answer / Text is required"),
  status: z.enum(["draft", "published"]),
  visibility: z.enum(["public_visibility", "internal_visibility"]),
  category_id: z.string(),
  keywords: z.string().optional(),
  created_by_id: z.preprocess((val) => String(val), z.string()),
});

interface ArticleFormProps {
  froala_key?: string;
  s3UploadSignature?: any;
  siteId?: string | string[];
  article?: any;
  articleId?: string | string[];
  currentUserName?: string;
  refetch?: any;
}

export default function ArticleForm({
  froala_key,
  s3UploadSignature,
  siteId,
  article,
  articleId,
  refetch,
}: ArticleFormProps) {
  const { data: accountPlan, isLoading: isLoadingAccountPlan } =
    useGetAccountPlan();
  const { data: user } = useUser();
  const { toast } = useToast();
  const rollbar = useRollbar();
  const queryClient = useQueryClient();
  const router = useRouter();
  const [isAutoWriterOpen, setIsAutoWriterOpen] = useState(false);
  const editorRef = useRef<any>(null);
  const pendingInsertRef = useRef<string | null>(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [disableWarning, setDisableWarning] = useState(false);
  const [openViewHistoryModal, setOpenViewHistoryModal] = useState(false);
  const { data: session, status } = useSession();
  // @ts-ignore
  const currentUserId = status === "authenticated" ? session?.user_id : null;

  useUnsavedChangesWarning(hasUnsavedChanges, disableWarning);
  const [submitType, setSubmitType] = useState<"done" | "continue">("done");

  const [localUpdatedAtHuman, setLocalUpdatedAtHuman] = useState<string | null>(
    null,
  );
  const [localUpdatedByName, setLocalUpdatedByName] = useState<string | null>(
    null,
  );

  // Helper to format ISO -> human (fallback if API doesn't send *_human)
  const formatHuman = (iso: string) => {
    const d = new Date(iso);
    const datePart = d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    const timePart = d.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    return `${datePart} at ${timePart}`;
  };

  const {
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(articleSchema),
    defaultValues: {
      title: "",
      text: "",
      status: "draft",
      visibility: "public_visibility",
      category_id: "",
      keywords: "",
      created_by_id: currentUserId?.toString() || "",
    },
  });

  useEffect(() => {
    if (article) {
      reset({
        title: article.title || "",
        text: article.text || "",
        status: article.status || "draft",
        visibility: article.visibility || "public_visibility",
        category_id: article.category_id?.toString() || "",
        keywords: article.keywords || "",
        created_by_id:
          article.created_by_id?.toString() || currentUserId?.toString() || "",
      });

      setLocalUpdatedAtHuman(null);
      setLocalUpdatedByName(null);
    }
  }, [article, currentUserId, reset]);

  useEffect(() => {
    if (
      article?.text &&
      editorRef.current &&
      typeof editorRef.current.html?.set === "function"
    ) {
      const currentHtml = editorRef.current.html.get();
      if (currentHtml !== article.text)
        editorRef.current.html.set(article.text);
    }
  }, [article?.text]);

  const { mutate, isPending } = useSaveArticle(siteId);
  const {
    mutate: mutateUpdate,
    mutateAsync: mutateUpdateAsync,
    isPending: isPendingUpdate,
  } = useUpdateArticle(siteId, articleId);
  const { mutate: mutateDelete } = useDeleteArticle(siteId);
  const [requestUpdateOpen, setRequestUpdateOpen] = useState(false);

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
          queryClient.refetchQueries({ queryKey: ["articles", siteId] });
          queryClient.refetchQueries({
            queryKey: ["article", siteId, articleId],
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
          queryClient.refetchQueries({ queryKey: ["articles", siteId] });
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

  // 3) Update handleAutoSave to use the server response
  const handleAutoSave = async (payload: any) => {
    try {
      const result = await mutateUpdateAsync(payload); // server returns the updated article

      // Prefer fields from the API response; fall back to formatting ISO date
      const updatedAtISO =
        result?.updated_at ?? result?.article?.updated_at ?? null;

      const updatedHuman =
        result?.updated_at_human ??
        (updatedAtISO ? formatHuman(updatedAtISO) : null);

      const updatedBy =
        result?.updated_by?.full_name ??
        result?.article?.updated_by?.full_name ??
        null;

      // ✅ reflect autosave in UI immediately from server truth
      if (updatedHuman) setLocalUpdatedAtHuman(updatedHuman);
      if (updatedBy) setLocalUpdatedByName(updatedBy);

      setHasUnsavedChanges(false);
    } catch (error: any) {
      const { errors } = error?.response?.data || {};
      toast({
        title: "Something went wrong",
        description: renderErrorList(errors),
        variant: "destructive",
        action: <ToastAction altText="Try again">Try again</ToastAction>,
      });
    }
  };

  if (!s3UploadSignature) {
    console.error("Missing s3UploadSignature");
    return null;
  }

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
          "paragraphFormat",
          "bold",
          "italic",
          "strikeThrough",
          "subscript",
          "superscript",
          "textColor",
          "backgroundColor",
          "clearFormatting",
          "alignLeft",
          "alignCenter",
          "formatOLSimple",
          "alignRight",
          "alignJustify",
          "quote",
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
    videoAllowedProviders: ["youtube", "vimeo", "yahoo", "dailymotion"],
    videoEditButtons: ["videoRemove", "videoSize"],
    videoResize: true,
  };

  const cdnHost = process.env.NEXT_PUBLIC_CDN_HOST;
  const s3UploadHost = "https://s3.amazonaws.com/helpsite-uploads";

  // @ts-ignore
  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col lg:flex-row gap-6 px-4 sm:px-6 py-6 w-full max-w-full"
      >
        {/* Main Form Column */}
        <div className="flex-1 space-y-6">
          {/* Title Field */}
          <div>
            <Label className="text-[#18181B] text-sm font-medium leading-none flex items-center gap-4">
              Article Title
              {article?.status === "published" && (
                <a
                  href={`${article?.public_url}`}
                  className="flex items-center gap-2 px-2 text-sm"
                  target="_blank"
                >
                  View <ExternalLink className="w-4 h-4" />
                </a>
              )}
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

          {/* Answer Field with Auto-Write */}
          <div>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
              <Label className="text-[#18181B] text-sm font-medium leading-none">
                Answer / Text
              </Label>
              <Button
                variant="outline"
                type="button"
                className="flex items-center gap-2 border-none border-green-500 text-green-500 hover:bg-white font-semibold text-sm leading-[20px] px-0 py-2 rounded-md"
                onClick={() => setIsAutoWriterOpen(true)}
              >
                <Image
                  src="/images/icons/ai-generate-text.svg"
                  alt="AI Icon"
                  width={16}
                  height={16}
                />
                Auto-Write Article (Beta)
              </Button>
            </div>

            <Controller
              name="created_by_id"
              control={control}
              render={({ field }) => <input type="hidden" {...field} />}
            />

            <Controller
              name="text"
              control={control}
              render={({ field }) => (
                <>
                  <TextEditor
                    config={{
                      ...froalaConfig,
                      events: {
                        initialized(this: any) {
                          editorRef.current = this;
                          if (
                            pendingInsertRef.current &&
                            this.html &&
                            typeof this.html.insert === "function"
                          ) {
                            this.html.insert(pendingInsertRef.current);
                            pendingInsertRef.current = null;
                          }
                          if (
                            article?.text &&
                            typeof this.html?.set === "function" &&
                            this.html.get() !== article.text
                          ) {
                            this.html.set(article.text);
                          }
                        },
                        contentChanged(this: any) {
                          if (this?.html?.get) {
                            const html = this.html.get();
                            setValue("text", html);
                            setHasUnsavedChanges(true);
                          }
                        },
                        keyup(this: any) {
                          const selection = this.selection?.element();
                          const isInsideBold = selection?.closest("b, strong");
                          const toolbarBoldActive = this.format.is("bold");
                          if (!toolbarBoldActive && isInsideBold) {
                            this.format.remove("bold");
                          }
                        },
                        keydown(this: any, e: any) {
                          if (e.key === "Enter") {
                            const selection = this.selection?.element();
                            const isInsideBold =
                              selection?.closest("b, strong");
                            const toolbarBoldActive = this.format.is("bold");
                            if (!toolbarBoldActive && isInsideBold) {
                              this.format.remove("bold");
                            }
                          }
                        },
                        "file.error": (error: any, response: any) =>
                          rollbar.error("Froala file upload error", {
                            error,
                            response,
                          }),
                        "filesManager.error": (error: any, response: any) =>
                          rollbar.error("Froala files manager error", {
                            error,
                            response,
                          }),
                        "imageManager.error": (error: any, response: any) =>
                          rollbar.error("Froala image manager error", {
                            error,
                            response,
                          }),
                        "save.error": (error: any, response: any) =>
                          rollbar.error("Froala save error", {
                            error,
                            response,
                          }),
                        "video.codeError": (error: any, response: any) =>
                          rollbar.error("Froala video code error", {
                            error,
                            response,
                          }),
                        "video.linkError": (error: any, response: any) =>
                          rollbar.error("Froala video link error", {
                            error,
                            response,
                          }),
                        "video.error": (error: any, response: any) =>
                          rollbar.error("Froala video upload error", {
                            error,
                            response,
                          }),
                        "image.error": (error: any, response: any) =>
                          rollbar.error("Froala image upload error", {
                            error,
                            response,
                          }),

                        // ✅ CDN URL replacement logic
                        "image.uploaded": function (response: any) {
                          try {
                            const res = JSON.parse(response);
                            if (res && res.link) {
                              const cdnLink = res.link.replace(
                                s3UploadHost,
                                cdnHost,
                              );
                              // @ts-ignore
                              this.image.insert(
                                cdnLink,
                                false,
                                null,
                                // @ts-ignore
                                this.image.get(),
                              );
                              return false; // Prevent Froala from inserting the S3 URL
                            }
                          } catch (e) {
                            console.error(
                              "Error replacing Froala image URL with CDN",
                              e,
                            );
                          }
                        },
                        "image.inserted": function ($img: any) {
                          const src = $img.attr("src");
                          if (src && src.startsWith(s3UploadHost)) {
                            const cdnSrc = src.replace(s3UploadHost, cdnHost);
                            $img.attr("src", cdnSrc);
                          }
                        },
                        "file.uploaded": function (response: any) {
                          try {
                            const res = JSON.parse(response);
                            if (res && res.link) {
                              res.link = res.link.replace(
                                s3UploadHost,
                                cdnHost,
                              );
                            }
                          } catch (e) {
                            console.error(
                              "Error replacing Froala file URL with CDN",
                              e,
                            );
                          }
                        },
                        "video.uploaded": function (response: any) {
                          try {
                            const res = JSON.parse(response);
                            if (res && res.link) {
                              res.link = res.link.replace(
                                s3UploadHost,
                                cdnHost,
                              );
                            }
                          } catch (e) {
                            console.error(
                              "Error replacing Froala video URL with CDN",
                              e,
                            );
                          }
                        },
                      },
                    }}
                    onModelChange={(newContent: string) => {
                      field.onChange(newContent);
                      setHasUnsavedChanges(true);
                    }}
                    onAutoSave={async (html, saveType) => {
                      const payload = {
                        article: {
                          text: html,
                          save_type: saveType,
                        },
                      };
                      if (articleId) {
                        await handleAutoSave(payload);
                      }
                    }}
                  />
                </>
              )}
            />
            {errors.text && (
              <p className="text-red-500 text-xs">{errors.text.message}</p>
            )}
          </div>
        </div>

        {/* Sidebar Card - Responsive */}
        <Card className="w-full lg:w-80 bg-[#FAFAFA] border border-[#E4E4E7] rounded-md shadow-none py-4">
          <CardContent className="space-y-4">
            <LoadingButton
              type="submit"
              className="w-full bg-white text-[#18181B] rounded-md hover:bg-gray-100 hover:text-black transition-colors"
              onClick={() => setSubmitType("continue")}
              loading={isPending || isPendingUpdate}
            >
              Save & continue editing
            </LoadingButton>

            <LoadingButton
              type="submit"
              className="w-full bg-[#3B82F6] text-white rounded-md hover:bg-[#2563EB] transition-colors"
              onClick={() => setSubmitType("done")}
              loading={isPending || isPendingUpdate}
            >
              Save & Done
            </LoadingButton>

            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setRequestUpdateOpen(true);
              }}
              className="w-full justify-center gap-2 text-[#3B82F6] hover:bg-[#F0F7FF] hover:text-[#1D4ED8] font-normal text-sm"
            >
              <SquarePen className="h-5 w-5" />
              Request Update
            </Button>

            {/* Status Field */}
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
                      <RadioGroupItem id="status-draft" value="draft" />
                      <Label htmlFor="status-draft">Draft</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <RadioGroupItem id="status-published" value="published" />
                      <Label htmlFor="status-published">Published</Label>
                    </div>
                  </RadioGroup>
                )}
              />
            </div>

            {/* Visibility Field */}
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
                      />
                      <Label htmlFor="visibility-public">Standard</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <RadioGroupItem
                        id="visibility-internal"
                        value="internal_visibility"
                      />
                      <Label htmlFor="visibility-internal">Internal</Label>
                    </div>
                  </RadioGroup>
                )}
              />
            </div>

            {/* Category Field */}
            <div className="mt-2">
              <Label className="text-[#18181B] text-sm font-medium leading-none">
                Category
              </Label>
              <Controller
                name="category_id"
                control={control}
                render={({ field: { value, onChange } }) => (
                  <CategorySelect
                    // @ts-ignore
                    siteId={siteId}
                    value={value}
                    onChange={onChange}
                  />
                )}
              />
            </div>

            {/* Keywords Field */}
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

            <Controller
              name="created_by_id"
              control={control}
              render={({ field }) => (
                <AuthorDropdown value={field.value} onChange={field.onChange} />
              )}
            />

            {article && (
              <div className="space-y-4 pt-4">
                {/* Created and Updated */}
                <div className="text-[12px] leading-[16px] text-muted-foreground space-y-1">
                  <p className="flex items-center gap-1">
                    <span className="font-normal text-gray-500">Created:</span>
                    {article.created_at_date || "2025-04-19"}
                    <span className="flex items-center gap-1 ml-1">
                      by
                      <span className="flex items-center gap-1">
                        <span className="rounded-full bg-gray-100 px-1 text-[10px] font-medium text-gray-500">
                          vi
                        </span>
                        <span className="font-normal text-gray-500">
                          {article.created_by?.full_name || "<username>"}
                        </span>
                      </span>
                    </span>
                  </p>
                  <p className="flex items-center gap-1">
                    <span className="font-normal text-gray-500">Updated:</span>
                    {article.updated_at_date || "2025-04-20"}
                    <span className="flex items-center gap-1 ml-1">
                      by
                      <span className="flex items-center gap-1">
                        <span className="rounded-full bg-gray-100 px-1 text-[10px] font-normal text-gray-500">
                          vi
                        </span>
                        <span className="font-normal text-gray-500">
                          {article.updated_by?.full_name || "<username>"}
                        </span>
                      </span>
                    </span>
                  </p>
                </div>

                {/* Draft last saved */}
                <div className="text-xs text-muted-foreground">
                  Draft last saved by{" "}
                  <span className="font-normal">
                    {localUpdatedByName ||
                      article.updated_by?.full_name ||
                      "<user_Name>"}
                  </span>
                  <br />
                  <span>
                    {localUpdatedAtHuman || article.updated_at_human || "—"}
                  </span>
                </div>

                {/* View History */}
                {!isLoadingAccountPlan &&
                  (accountPlan?.trial_period === true ||
                    ["Plus", "Gold", "Enterprise"].includes(
                      accountPlan?.current_product?.name,
                    )) && (
                    <Button
                      variant="outline"
                      className="w-full justify-center gap-2 rounded-lg border border-gray-300 py-2"
                      onClick={() => setOpenViewHistoryModal(true)}
                      type="button"
                    >
                      View drafts & version history
                    </Button>
                  )}

                {openViewHistoryModal && (
                  <VersionHistorySheet
                    open={openViewHistoryModal}
                    onClose={() => setOpenViewHistoryModal(false)}
                    siteId={siteId}
                    articleId={article.id}
                    refetch={refetch}
                  />
                )}

                {/* Duplicate Article */}
                <Button
                  variant="ghost"
                  className="w-full justify-center gap-2 rounded-lg bg-gray-100 py-2 text-black hover:bg-gray-200"
                  onClick={() => {
                    toast({
                      title: "Duplicate Article clicked",
                      description: "Add your duplication logic here.",
                    });
                  }}
                  type="button"
                >
                  <Copy className="h-5 w-5 text-black" />
                  Duplicate Article
                </Button>

                {/* Delete Article */}
                <ConfirmDialog
                  title="Delete Article?"
                  description={`Are you sure you want to delete "${article.title}"? This action cannot be undone.`}
                  confirmText="Delete"
                  cancelText="Cancel"
                  onConfirm={() => handleDelete(article.id)}
                  triggerText={
                    <Button
                      className="w-full justify-center gap-2 bg-transparent text-red-600 shadow-none hover:bg-gray-100"
                      type="button"
                    >
                      <Trash2 className="h-4 w-4" /> Delete Article
                    </Button>
                  }
                />

                {/* Last edited (moved under Delete) — hover tooltip + click popover */}
                <TooltipProvider delayDuration={150}>
                  <Tooltip>
                    <Popover>
                      {/* Shared trigger for both hover & click */}
                      <TooltipTrigger asChild>
                        <PopoverTrigger asChild>
                          <button
                            type="button"
                            className="text-xs text-muted-foreground text-left mt-1 outline-none"
                          >
                            <div>
                              Last edited by{" "}
                              <span className="font-normal">
                                {article.updated_by?.full_name || "HelpSite"}
                              </span>
                            </div>
                            <div>
                              {formatLocal(
                                article.updated_at || article.updated_at_date,
                                false,
                                user?.time_zone,
                              )}
                            </div>
                          </button>
                        </PopoverTrigger>
                      </TooltipTrigger>

                      {/* Hover tooltip */}
                      <TooltipContent
                        side="left"
                        align="start"
                        className="max-w-sm bg-white border text-black"
                      >
                        <div className="text-xs leading-5">
                          Edited by{" "}
                          <b>
                            {article.updated_by?.full_name || "<user_Name>"}
                          </b>{" "}
                          on{" "}
                          {formatLocal(
                            article.updated_at || article.updated_at_date,
                            true,
                            user?.time_zone,
                          )}
                          <br />
                          Created by{" "}
                          <b>
                            {article.created_by?.full_name || "<user_Name>"}
                          </b>{" "}
                          on{" "}
                          {formatLocal(
                            article.created_at || article.created_at_date,
                            true,
                            user?.time_zone,
                          )}
                        </div>
                      </TooltipContent>

                      {/* Click popover */}
                      <PopoverContent
                        side="left"
                        align="start"
                        className="max-w-sm text-xs leading-5"
                      >
                        <div>
                          Edited by{" "}
                          <b>
                            {article.updated_by?.full_name || "<user_Name>"}
                          </b>{" "}
                          on{" "}
                          {formatLocal(
                            article.updated_at || article.updated_at_date,
                            true,
                            user?.time_zone,
                          )}
                        </div>
                        <div>
                          Created by{" "}
                          <b>
                            {article.created_by?.full_name || "<user_Name>"}
                          </b>{" "}
                          on{" "}
                          {formatLocal(
                            article.created_at || article.created_at_date,
                            true,
                            user?.time_zone,
                          )}
                        </div>
                      </PopoverContent>
                    </Popover>
                  </Tooltip>
                </TooltipProvider>
              </div>
            )}
          </CardContent>
        </Card>
      </form>

      {/* AutoWriter Modal */}
      {isAutoWriterOpen && (
        <AutoWriterModal
          siteId={siteId}
          isOpen={isAutoWriterOpen}
          onClose={() => setIsAutoWriterOpen(false)}
          setDraftContent={(content: string) => {
            // @ts-ignore
            editorRef.current.html.insert(content);
          }}
        />
      )}

      <ArticleRequestModal
        open={requestUpdateOpen}
        onClose={() => setRequestUpdateOpen(false)}
        onSubmit={(data: any) => {
          console.log("Request update submitted:", data);
        }}
        // @ts-ignore
        siteId={siteId}
        // @ts-ignore
        article={article}
      />
    </>
  );
}
