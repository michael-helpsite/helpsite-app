"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { LoadingButton } from "@/components/loading-button";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { useTeamMembers } from "@/hooks/teams/useTeamMembers";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search } from "lucide-react";
import { useCreateArticleRequest } from "@/hooks/article_requests/useCreateArticleRequest";
import { useToast } from "@/hooks/use-toast";
import { ToastAction } from "@/components/ui/toast";
import { renderErrorList } from "@/lib/formatter";
import { useQueryClient } from "@tanstack/react-query";
import useSupabaseBrowser from "@/utils/supabase-browser";
import { useCreateNotification } from "@/hooks/notifications/useCreateNotification";
import { useSession } from "next-auth/react";
import ArticleDropdown from "@/components/articles/article-dropdown";

const schema = z.object({
  assignedTo: z.string().min(1, "Assigned team member is required"),
  mainRequest: z.string().min(1, "Main request is required"),
  description: z.string().optional(),
  relatedArticle: z.string().or(z.number().transform(String)),
});

type FormValues = z.infer<typeof schema>;

type ArticleRequestModalProps = {
  open: boolean;
  onClose: () => void;
  siteId: string | number;
  article: { id: string; title: string } | null;
};

export function ArticleRequestModal({
  open,
  onClose,
  siteId,
  article,
}: ArticleRequestModalProps) {
  const { toast } = useToast();
  const supabase = useSupabaseBrowser();
  const queryClient = useQueryClient();
  const { data: session, status } = useSession();

  const user = {
    // @ts-ignore
    id: status == "authenticated" ? session?.user_id : "",
    // @ts-ignore
    name: status == "authenticated" ? session?.full_name : "",
    email: status == "authenticated" ? session?.user?.email : "",
    avatar: status == "authenticated" ? session?.user?.image : "CN",
  };

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      assignedTo: "",
      mainRequest: "",
      description: "",
      relatedArticle: article?.id ? article.id.toString() : "none",
    },
  });

  useEffect(() => {
    if (article) {
      form.setValue("relatedArticle", article.id.toString());
    }
  }, [article, form]);

  const { data: { users = [] } = {} } = useTeamMembers();
  const { mutateAsync: createArticleRequest } = useCreateArticleRequest(siteId);
  const { mutateAsync: createNotification } = useCreateNotification(supabase);

  const handleFormSubmit = async (values: FormValues) => {
    try {
      const result = await createArticleRequest({
        main_request: values.mainRequest,
        description: values.description,
        due_on: null, // Or include due_on in your form if needed
        copy_sent: false, // Or map from form if needed
        user_id: values.assignedTo,
        article_id:
          values.relatedArticle !== "none" ? values.relatedArticle : null,
      });

      await createNotification({
        user_id: Number(values.assignedTo),
        content: {
          main_request: values.mainRequest,
          description: values.description,
        },
        metadata: {
          type: "article_request",
          article_request_id: result.id,
          due_on: null,
          copy_sent: false,
          article_id:
            values.relatedArticle !== "none" ? values.relatedArticle : null,
          article_title: article?.title,
          author: user,
        },
      });

      toast({
        title: "Request sent",
        description: "an article request was succesfully sent.",
      });

      queryClient.refetchQueries({
        queryKey: ["site", siteId, "articleRequests"],
      });

      form.reset();
      onClose();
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

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="w-full h-screen max-w-none rounded-none bg-white sm:w-[512px] sm:h-auto sm:rounded-lg">
        <DialogHeader className="text-left">
          <DialogTitle className="text-left">Article request</DialogTitle>
          <p className="text-left text-[12px] text-gray-500 font-[300]">
            Describe what you want for the article.
          </p>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleFormSubmit)}
            className="space-y-4 mt-[-5px]"
          >
            <FormField
              control={form.control}
              name="assignedTo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Assigned team member</FormLabel>
                  <FormControl>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select team member" />
                      </SelectTrigger>
                      <SelectContent>
                        <div className="p-2 relative">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input
                            placeholder="Search for team member"
                            className="pl-8 mb-2"
                            onChange={(e) => {
                              const value = e.target.value.toLowerCase();
                              const items =
                                document.querySelectorAll("[data-select-item]");
                              items.forEach((item) => {
                                const text =
                                  item.textContent?.toLowerCase() || "";
                                (item as HTMLElement).style.display =
                                  text.includes(value) ? "block" : "none";
                              });
                            }}
                          />
                        </div>
                        {users.map((user: any) => (
                          <SelectItem
                            key={user.id}
                            value={String(user.id)}
                            data-select-item
                          >
                            {user.full_name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                  <p className="text-[12px] text-gray-500 font-[300]">
                    They will also be notified about the request
                  </p>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="mainRequest"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Main request</FormLabel>
                  <FormControl>
                    <Input placeholder="" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="" {...field} />
                  </FormControl>
                  <FormMessage />
                  <p className="text-[12px] text-gray-500 font-[300]">
                    Add helpful context on what the request/article is about
                  </p>
                </FormItem>
              )}
            />

            {article ? (
              <FormField
                control={form.control}
                name="relatedArticle"
                render={() => (
                  <FormItem>
                    <FormLabel>Relates to existing article?</FormLabel>
                    <FormControl>
                      <Input
                        value={article.title || "None"}
                        readOnly
                        className="bg-gray-100"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ) : (
              <FormField
                control={form.control}
                name="relatedArticle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Relates to existing article?</FormLabel>
                    <FormControl>
                      <ArticleDropdown
                        siteId={siteId}
                        value={field.value}
                        onChange={field.onChange}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <DialogFooter className="flex justify-between pt-2">
              <Button
                type="button"
                onClick={onClose}
                className="bg-[#F4F4F5] text-[#18181B]"
              >
                Close
              </Button>
              <LoadingButton
                type="submit"
                loading={form.formState.isSubmitting}
                className="bg-[#3B82F6] text-[#FAFAFA] hover:bg-[#2563EB] disabled:opacity-50 transition-colors"
              >
                Save
              </LoadingButton>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
