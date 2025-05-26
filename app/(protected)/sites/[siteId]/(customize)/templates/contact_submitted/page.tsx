"use client";

import { useForm, Controller } from "react-hook-form";
import { useParams } from "next/navigation";
import { useSaveTemplate } from "@/hooks/templates/useSaveTemplate";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import AceEditor from "react-ace";
import { useGetTemplate } from "@/hooks/templates/useGetTemplate";
import "ace-builds/src-noconflict/mode-liquid";
import "ace-builds/src-noconflict/theme-github";
import "ace-builds/src-noconflict/ext-language_tools";
import { Save, Loader2Icon, RefreshCcw } from "lucide-react";
import { LoadingButton } from "@/components/loading-button";
import { useToast } from "@/hooks/use-toast";
import { ToastAction } from "@/components/ui/toast";
import { renderErrorList } from "@/lib/formatter";
import { ErrorMessage } from "@/components/error-message";
import { Button } from "@/components/ui/button";
import ConfirmDialog from "@/components/confirm-dialog";
import { useEffect } from "react";

export default function CustomizeLayoutPage() {
  const { toast } = useToast();
  const templateName = "contact_submitted";
  const { siteId } = useParams();
  const { data, isLoading, error } = useGetTemplate(siteId, templateName);

  const template = data?.site;
  const default_template = data?.default_template;

  const { control, handleSubmit, watch, setValue, reset } = useForm({
    defaultValues: {
      template_contact_submitted_custom: false,
      template_contact_submitted: "",
    },
  });

  const { mutate: saveTemplate, isPending } = useSaveTemplate(
    siteId,
    templateName,
  );

  useEffect(() => {
    if (template) {
      reset({
        template_contact_submitted_custom:
          template.template_contact_submitted_custom || false,
        template_contact_submitted: template.template_contact_submitted || "",
      });
    }
  }, [template, reset]);

  const onSubmit = async (data: any) => {
    saveTemplate(
      {
        template_contact_submitted_custom:
          data.template_contact_submitted_custom,
        template_contact_submitted: data.template_contact_submitted,
      },
      {
        onSuccess: () => {
          toast({
            title: "Template updated",
            description: "Template was successfully updated.",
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

  const handleRestore = () => {
    setValue("template_contact_submitted", default_template || "");
  };

  if (isLoading) return <Loader2Icon className="animate-spin" />;
  if (error) return <ErrorMessage error={error} resource="template" />;

  return (
    <div className="max-w-full space-y-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="flex justify-between">
          <div className="flex items-center gap-2">
            <Controller
              name="template_contact_submitted_custom"
              control={control}
              render={({ field }) => (
                <div className="flex items-center gap-2">
                  <Switch
                    id="use-custom-layout"
                    checked={field.value}
                    onCheckedChange={(checked) => field.onChange(checked)}
                  />
                  <Label
                    htmlFor="use-custom-layout"
                    className="text-sm font-medium text-[#18181B]"
                  >
                    Use custom layout
                  </Label>
                </div>
              )}
            />
          </div>
          <div className="flex items-center gap-4">
            <ConfirmDialog
              title="Restore default formatting?"
              description={`This will reset your HTML formatting to the original HelpSite defaults. Any custom changes you've made will be lost. <br /><br /> This action can't be undone.`}
              confirmText="Restore Defaults"
              cancelText="Cancel"
              onConfirm={handleRestore}
              confirmButtonClassName="bg-[#3B82F6] text-white hover:bg-blue-600 transition-colors"
              // @ts-ignore
              triggerText={
                <Button variant="outline" className="h-10">
                  <RefreshCcw className="w-4 h-4" />
                  Restore to Default
                </Button>
              }
            />
            <LoadingButton
              type="submit"
              loading={isPending}
              className="group flex items-center h-10 px-4 py-2 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-300 bg-[#2563EB] text-white hover:bg-blue-700"
            >
              <Save className="mr-2 h-4 w-4 transition-colors group-hover:text-white" />
              Save Template
            </LoadingButton>
          </div>
        </div>

        <Controller
          name="template_contact_submitted"
          control={control}
          render={({ field }) => (
            <AceEditor
              mode="liquid"
              theme="github"
              onChange={(val) => field.onChange(val)}
              value={field.value}
              name="template_contact_submitted"
              editorProps={{ $blockScrolling: true }}
              showPrintMargin={false}
              onLoad={(editorInstance) => {
                const viewportHeight = window.innerHeight;
                const offset = 300;
                const calculatedHeight = Math.max(viewportHeight - offset, 360);

                editorInstance.container.style.height = `${calculatedHeight}px`;
                editorInstance.resize();
              }}
              style={{
                border: "1px solid #E4E4E7",
                borderRadius: "4px",
                width: "100%",
              }}
              readOnly={!watch("template_contact_submitted_custom")}
            />
          )}
        />
      </form>
    </div>
  );
}
