"use client";

import { useState } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import Link from "next/link";
import AceEditor from "react-ace";

import "ace-builds/src-noconflict/mode-java";
import "ace-builds/src-noconflict/theme-github";
import "ace-builds/src-noconflict/ext-language_tools";

export default function CustomizeLayoutPage() {
  const [useCustomLayout, setUseCustomLayout] = useState(false);
  const [code, setCode] = useState(`<!-- Start editing your layout here -->`);

  function onChange(newValue) {
    console.log("change", newValue);
  }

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

      <AceEditor
        mode="ace/mode/liquid"
        theme="github"
        onChange={onChange}
        name="UNIQUE_ID_OF_DIV"
        editorProps={{ $blockScrolling: true }}
      />
    </div>
  );
}
