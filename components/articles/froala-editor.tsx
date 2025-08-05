"use client";

import React, { useEffect, useRef } from "react";
import FroalaEditor from "react-froala-wysiwyg";

// Froala CSS
import "froala-editor/css/froala_style.min.css";
import "froala-editor/css/froala_editor.pkgd.min.css";

// Froala JS Plugins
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
  const lastSavedAt = useRef<number>(Date.now());
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latestContentRef = useRef<string>("");

  const debouncedAutoSave = (content: string) => {
    latestContentRef.current = content;

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      const now = Date.now();
      const timeSinceLastSave = now - lastSavedAt.current;

      const isMilestone =
        timeSinceLastSave >= MILESTONE_MIN_MS &&
        timeSinceLastSave <= MILESTONE_INTERVAL_MS;

      const saveType: SaveType = isMilestone ? "milestone" : "autosave";

      lastSavedAt.current = now;

      if (onAutoSave) {
        onAutoSave(content, saveType);
      }
    }, AUTO_SAVE_INTERVAL_MS);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <FroalaEditor
      tag="textarea"
      config={{
        ...config,
        events: {
          ...(config?.events || {}),
          contentChanged: function () {
            const html = this.html?.get?.() || "";
            onModelChange?.(html);
            debouncedAutoSave(html);
          },
        },
      }}
      onModelChange={onModelChange}
    />
  );
}
