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

interface TextEditorProps {
  config?: any;
  onModelChange?: (content: string) => void;
  onAutoSave?: (content: string, milestone?: boolean) => void;
}

const AUTO_SAVE_INTERVAL_MS = 30000; // 30s debounce
const MILESTONE_INTERVAL_MS = 30 * 60 * 1000; // 30 minutes

export default function TextEditor({
  config,
  onModelChange,
  onAutoSave,
}: TextEditorProps) {
  const lastSavedAt = useRef<number>(Date.now());
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latestContentRef = useRef<string>("");

  // This function handles debounced auto-saving of content.
  // It ensures that auto-save only happens after a delay, and optionally marks some saves as milestones.
  const debouncedAutoSave = (content: string) => {
    // Update the latest content reference
    latestContentRef.current = content;

    // Clear any existing timeout to prevent overlapping saves
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    // Set a new timeout to trigger the auto-save after a delay
    timeoutRef.current = setTimeout(() => {
      const now = Date.now();
      const timeSinceLastSave = now - lastSavedAt.current;

      // Determine if this auto-save should be marked as a milestone
      // A milestone is created only if the last save was between 25–30 minutes ago
      const isMilestone =
        timeSinceLastSave >= 25 * 60 * 1000 && // at least 25 minutes
        timeSinceLastSave <= MILESTONE_INTERVAL_MS; // at most 30 minutes (assuming MILESTONE_INTERVAL_MS = 30 * 60 * 1000)

      // Update the last saved timestamp
      lastSavedAt.current = now;

      // Trigger the actual auto-save callback with the content and milestone flag
      if (onAutoSave) onAutoSave(content, isMilestone);
    }, AUTO_SAVE_INTERVAL_MS); // Wait this long after the last change before triggering auto-save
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
