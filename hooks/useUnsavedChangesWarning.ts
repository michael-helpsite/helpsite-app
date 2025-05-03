"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Hook to warn users about unsaved changes when navigating or reloading.
 * Works with Next.js App Router.
 */
export function useUnsavedChangesWarning(
  hasUnsavedChanges: boolean,
  disableWarning: boolean = false,
) {
  const pathname = usePathname();
  const prevPathRef = useRef(pathname);

  // Warn on tab close or refresh
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!hasUnsavedChanges || disableWarning) return;
      e.preventDefault();
      e.returnValue =
        "You have unsaved changes. Are you sure you want to leave?";
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [hasUnsavedChanges, disableWarning]);

  // Detect internal route changes
  useEffect(() => {
    if (!hasUnsavedChanges || disableWarning) {
      prevPathRef.current = pathname;
      return;
    }

    if (prevPathRef.current !== pathname) {
      const confirmExit = window.confirm(
        "You have unsaved changes. Are you sure you want to leave?",
      );
      if (!confirmExit) {
        // Stay on the current path
        history.pushState(null, "", prevPathRef.current);
      } else {
        prevPathRef.current = pathname;
      }
    }
  }, [pathname, hasUnsavedChanges, disableWarning]);
}
