"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import AceEditor from "react-ace";
import { useParams } from "next/navigation";
import { useGetTemplate } from "@/hooks/templates/useGetTemplate";

import "ace-builds/src-noconflict/mode-liquid"; // Use the correct mode for Liquid
import "ace-builds/src-noconflict/theme-github";
import "ace-builds/src-noconflict/ext-language_tools";

export default function CustomizeLayoutPage() {
  const [useCustomLayout, setUseCustomLayout] = useState(false);
  const { siteId } = useParams();
  const { data: template, isLoading, error } = useGetTemplate(siteId, "layout");

  // Handle editor changes
  function onChange(newValue: any) {
    console.log("change", newValue);
  }

  if (template) {
    console.log(template.template_layout);
  }

  // Handle the case when template is loading or error occurs
  if (isLoading) return <p>Loading template...</p>;
  if (error) return <p>Error loading template: {error.message}</p>;

  return (
    <div className="max-w-full space-y-6">
      {/* Custom Layout Toggle */}
      <div className="flex items-center gap-2">
        <Switch
          id="use-custom-layout"
          checked={useCustomLayout}
          onCheckedChange={setUseCustomLayout}
        />
        <Label
          htmlFor="use-custom-layout"
          className="text-sm font-medium text-[#18181B]"
        >
          Use custom layout
        </Label>
      </div>

      {template && (
        <AceEditor
          mode="html"
          theme="tomorrow"
          onChange={onChange}
          name="UNIQUE_ID_OF_DIV"
          value={template.template_layout}
          editorProps={{ $blockScrolling: true }}
          style={{
            border: "1px solid #E4E4E7",
            borderRadius: "4px",
            width: "100%",
          }}
        />
      )}
    </div>
  );
}
