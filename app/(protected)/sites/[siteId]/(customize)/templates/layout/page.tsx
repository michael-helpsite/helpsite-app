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
      {/* Title and Help Links */}
      <div className="space-y-2">
        <h1 className="text-[18px] leading-[28px] font-medium text-[#18181B]">
          Customize Layout & HTML
        </h1>
        <p className="text-sm text-[#71717A] leading-[20px]">
          Need help?{" "}
          <a
            href="mailto:info@helpsite.com"
            className="text-blue-600 underline"
          >
            info@helpsite.com
          </a>{" "}
          ·{" "}
          <Link
            href="https://help.helpsite.com/articles/6-custom-htmlcss"
            target="_blank"
            className="text-blue-600 underline"
          >
            Documentation
          </Link>{" "}
          ·{" "}
          <Link
            href="https://shopify.github.io/liquid/basics/introduction/"
            target="_blank"
            className="text-blue-600 underline"
          >
            Liquid
          </Link>
        </p>
      </div>

      {/* Trial Alert */}
      <Alert className="bg-blue-50 border border-blue-400 text-blue-700">
        <AlertDescription>
          You are able to use this feature during your 30 day free trial.
          Upgrade to the Gold plan if you'd like your Layout/HTML to stick
          around beyond that time.
        </AlertDescription>
      </Alert>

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
