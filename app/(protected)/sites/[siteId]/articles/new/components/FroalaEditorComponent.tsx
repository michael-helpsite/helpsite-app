"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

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

// Lazy load Froala Editor for Next.js SSR support
const FroalaEditor = dynamic(() => import("react-froala-wysiwyg"), {
  ssr: false,
});

interface FroalaEditorProps {
  value: string;
  onChange: (newValue: string) => void;
  froalaKey: string;
  s3UploadSignature: {
    bucket: string;
    key_start: string;
    acl: string;
    access_key: string;
    policy: string;
    signature: string;
  };
}

export default function FroalaEditorComponent({
  value,
  onChange,
  froalaKey,
  s3UploadSignature,
}: FroalaEditorProps) {
  const [content, setContent] = useState(value);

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
    key: froalaKey,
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

  return (
    <FroalaEditor
      tag="textarea"
      model={content}
      config={froalaConfig}
      onModelChange={(newContent) => {
        setContent(newContent);
        onChange(newContent);
      }}
    />
  );
}
