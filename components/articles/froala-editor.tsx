"use client";

import React, { useEffect, useRef } from "react";
import FroalaEditor from "react-froala-wysiwyg";

// Froala CSS
import "froala-editor/css/froala_style.min.css";
import "froala-editor/css/froala_editor.pkgd.min.css";

// Froala Plugins (same as before)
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
import "froala-editor/js/plugins/draggable.min.js";
import "froala-editor/js/plugins/entities.min.js";
import "froala-editor/js/plugins/inline_style.min.js";
import "froala-editor/js/plugins/line_breaker.min.js";
import "froala-editor/js/plugins/print.min.js";
import "froala-editor/js/plugins/quote.min.js";
import "froala-editor/js/plugins/url.min.js";

type SaveType = "autosave" | "milestone";

interface TextEditorProps {
  config?: any;
  onModelChange?: (content: string) => void;
  onAutoSave?: (content: string, saveType: SaveType) => void;
}

const AUTO_SAVE_INTERVAL_MS = 10 * 1000; // 10 seconds
const MILESTONE_INTERVAL_MS = 30 * 60 * 1000; // 30 minutes
const MILESTONE_MIN_MS = 25 * 60 * 1000; // 25 minutes

export default function TextEditor({
  config,
  onModelChange,
  onAutoSave,
}: TextEditorProps) {
  const lastMilestoneSaveAt = useRef<number>(Date.now());
  const latestContentRef = useRef<string>("");

  useEffect(() => {
    const interval = setInterval(() => {
      const content = latestContentRef.current;
      const now = Date.now();
      const timeSinceMilestone = now - lastMilestoneSaveAt.current;

      if (!content.trim()) return;

      const isMilestone =
        timeSinceMilestone >= MILESTONE_MIN_MS &&
        timeSinceMilestone <= MILESTONE_INTERVAL_MS;

      const saveType: SaveType = isMilestone ? "milestone" : "autosave";

      if (onAutoSave) {
        onAutoSave(content, saveType);
        if (isMilestone) {
          lastMilestoneSaveAt.current = now;
        }
      }
    }, AUTO_SAVE_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [onAutoSave]);

  return (
    <FroalaEditor
      tag="textarea"
      config={{
        ...config,
        events: {
          ...(config?.events || {}),
          contentChanged: function () {
            const html = this.html?.get?.() || "";
            latestContentRef.current = html;
            onModelChange?.(html);
          },
        },
      }}
      onModelChange={onModelChange}
    />
  );
}
