"use client";

import { useState } from "react";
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
import { Save } from "lucide-react";
import { LoadingButton } from "@/components/loading-button";
import { useToast } from "@/hooks/use-toast";
import { Loader2Icon } from "lucide-react";
import { ToastAction } from "@/components/ui/toast";
import { renderErrorList } from "@/lib/formatter";
import { ErrorMessage } from "@/components/error-message";

export default function CustomizeLayoutPage() {
  const { toast } = useToast();
  const templateName = "contact_submitted";
  const [templateLayout, setTemplateLayout] = useState("");
  const { siteId } = useParams();
  const {
    data: template,
    isLoading,
    error,
  } = useGetTemplate(siteId, templateName);

  // React Hook Form setup
  const { control, handleSubmit, watch } = useForm({
    defaultValues: {
      template_contact_submitted_custom:
        template?.template_contact_submitted_custom || false, // Boolean for switch state
      template_contact_submitted: template?.template_contact_submitted || "",
    },
  });

  // useSaveTemplate mutation hook
  const { mutate: saveTemplate, isPending } = useSaveTemplate(
    siteId,
    templateName,
  );

  // Handle editor changes
  const onEditorChange = (newValue: string) => {
    setTemplateLayout(newValue);
  };

  // Handle form submission (save template)
  const onSubmit = async (data: any) => {
    const updatedData = {
      template_contact_submitted: templateLayout,
      template_contact_submitted_custom: data.template_contact_submitted_custom,
    };
    saveTemplate(updatedData, {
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
    });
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
                    checked={field.value} // Control switch state from react-hook-form
                    onCheckedChange={(checked) => field.onChange(checked)} // Update form state when toggled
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
          <LoadingButton
            type="submit"
            loading={isPending}
            className="group flex items-center h-10 px-4 py-2 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-300 bg-[#2563EB] text-white hover:bg-blue-700"
          >
            <Save className="mr-2 h-4 w-4 transition-colors group-hover:text-white" />
            Save Template
          </LoadingButton>
        </div>

        {template && (
          <Controller
            name="template_contact_submitted"
            control={control}
            render={() => (
              <AceEditor
                mode="liquid"
                theme="github"
                onChange={onEditorChange}
                name="template_contact_submitted"
                defaultValue={template?.template_contact_submitted}
                editorProps={{ $blockScrolling: true }}
                showPrintMargin={false}
                onLoad={(editorInstance) => {
                  const viewportHeight = window.innerHeight;
                  const offset = 300; // adjust this based on surrounding UI
                  const calculatedHeight = Math.max(
                    viewportHeight - offset,
                    360,
                  );

                  editorInstance.container.style.height = `${calculatedHeight}px`;
                  editorInstance.resize();
                }}
                style={{
                  border: "1px solid #E4E4E7",
                  borderRadius: "4px",
                  width: "100%",
                }}
                readOnly={!watch("template_contact_submitted_custom")} // Disable editor when the switch is off
              />
            )}
          />
        )}
      </form>
    </div>
  );
}
