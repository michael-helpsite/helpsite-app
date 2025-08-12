"use client";

import React, { useEffect, useRef } from "react";
import FroalaEditor from "react-froala-wysiwyg";

// Froala CSS
import "froala-editor/css/froala_style.min.css";
import "froala-editor/css/froala_editor.pkgd.min.css";

// Froala Plugins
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
  onAutoSave?: (content: string, saveType: SaveType) => void | Promise<void>;
}

const AUTO_SAVE_INTERVAL_MS = 10 * 1000; // 10s
const MILESTONE_INTERVAL_MS = 30 * 60 * 1000; // 30m
const MILESTONE_MIN_MS = 25 * 60 * 1000; // 25m
const IDLE_THRESHOLD_MS = 3000; // don't autosave if typing within last 3s

export default function TextEditor({
  config,
  onModelChange,
  onAutoSave,
}: TextEditorProps) {
  const lastMilestoneSaveAt = useRef<number>(Date.now());
  const latestContentRef = useRef<string>("");
  const isTypingRef = useRef<boolean>(false);
  const stopTypingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Debounce helper to mark "not typing" after inactivity
  const markTypingActivity = () => {
    isTypingRef.current = true;
    if (stopTypingTimerRef.current) clearTimeout(stopTypingTimerRef.current);
    stopTypingTimerRef.current = setTimeout(() => {
      isTypingRef.current = false;
      stopTypingTimerRef.current = null;
    }, IDLE_THRESHOLD_MS);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const content = latestContentRef.current;
      const now = Date.now();
      const timeSinceMilestone = now - lastMilestoneSaveAt.current;

      if (!content.trim()) return;

      // 🚫 Skip autosave while typing or within idle threshold window
      if (isTypingRef.current) return;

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

  useEffect(() => {
    return () => {
      if (stopTypingTimerRef.current) clearTimeout(stopTypingTimerRef.current);
    };
  }, []);

  return (
    <FroalaEditor
      tag="textarea"
      config={{
        ...config,
        events: {
          ...(config?.events || {}),
          // Fires frequently while editing; keep the latest HTML in a ref
          contentChanged: function () {
            const html = this.html?.get?.() || "";
            latestContentRef.current = html;
            onModelChange?.(html);
          },
          // Mark typing on key activity (reliable even if contentChanged batches)
          keydown: () => {
            markTypingActivity();
          },
          keyup: () => {
            markTypingActivity();
          },
          // IME composition handling (for asian languages, etc.)
          compositionstart: () => {
            isTypingRef.current = true;
          },
          compositionend: () => {
            markTypingActivity();
          },
          // Save immediately on blur if you like:
          // blur: () => {
          //   if (onAutoSave && latestContentRef.current.trim()) {
          //     onAutoSave(latestContentRef.current, "autosave");
          //   }
          // },
        },
      }}
      onModelChange={onModelChange}
    />
  );
}
