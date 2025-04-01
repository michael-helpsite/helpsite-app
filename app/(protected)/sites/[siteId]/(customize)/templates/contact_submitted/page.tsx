"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { useParams } from "next/navigation";
import { useSaveTemplate } from "@/hooks/templates/useSaveTemplate";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import AceEditor from "react-ace";
import { useGetTemplate } from "@/hooks/templates/useGetTemplate";
import "ace-builds/src-noconflict/mode-liquid"; // Correct mode for Liquid
import "ace-builds/src-noconflict/theme-github";
import "ace-builds/src-noconflict/ext-language_tools";
import { Save } from "lucide-react";

export default function CustomizeLayoutPage() {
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
      template_layout_custom: template?.template_layout_custom || false, // Boolean for switch state
      template_layout: template?.template_layout || "",
    },
  });

  // useSaveTemplate mutation hook
  const { mutate: saveTemplate } = useSaveTemplate(siteId, templateName);

  // Handle editor changes
  const onEditorChange = (newValue: string) => {
    setTemplateLayout(newValue);
  };

  // Handle form submission (save template)
  const onSubmit = async (data: any) => {
    const updatedData = {
      template_layout: templateLayout,
      template_layout_custom: data.template_layout_custom,
    };
    saveTemplate(updatedData);
  };

  // Handle the case when template is loading or error occurs
  if (isLoading) return <p>Loading template...</p>;
  if (error) return <p>Error loading template: {error.message}</p>;

  return (
    <div className="max-w-full space-y-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="flex justify-between">
          <div className="flex items-center gap-2">
            <Controller
              name="template_layout_custom"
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
          <Button
            className="flex items-center bg-[#2563EB] text-white h-10 px-4 py-2 rounded-md"
            type="submit"
          >
            <Save className="mr-2 h-4 w-4" /> {/* Save icon */}
            Save Template
          </Button>
        </div>

        {template && (
          <Controller
            name="template_layout"
            control={control}
            render={() => (
              <AceEditor
                mode="liquid"
                theme="github"
                onChange={onEditorChange}
                name="template_layout"
                defaultValue={template?.template_layout}
                editorProps={{ $blockScrolling: true }}
                style={{
                  border: "1px solid #E4E4E7",
                  borderRadius: "4px",
                  width: "100%",
                  height: "300px",
                }}
                readOnly={!watch("template_layout_custom")} // Disable editor when the switch is off
              />
            )}
          />
        )}
      </form>
    </div>
  );
}
