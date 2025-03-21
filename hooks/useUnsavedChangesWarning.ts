import { useEffect } from "react";
import { useRouter } from "next/navigation";

/**
 * Hook to warn users about unsaved changes before leaving the page.
 * Works for browser navigation (refresh, closing tab) and Next.js App Router navigation.
 * @param {boolean} hasUnsavedChanges - If true, the user will be warned.
 */
export const useUnsavedChangesWarning = (hasUnsavedChanges: boolean) => {
  const router = useRouter();

  useEffect(() => {
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (!hasUnsavedChanges) return;
      event.preventDefault();
      event.returnValue =
        "You have unsaved changes. Are you sure you want to leave?";
    };

    const handleNavigation = () => {
      if (!hasUnsavedChanges) return;
      const confirmExit = window.confirm(
        "You have unsaved changes. Are you sure you want to leave?",
      );
      if (!confirmExit) throw "Navigation aborted.";
    };

    // Warn before closing tab or refreshing page
    window.addEventListener("beforeunload", handleBeforeUnload);

    // Intercept Next.js router navigation
    // @ts-ignore
    router.prefetch = (url) => handleNavigation(url);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [hasUnsavedChanges, router]);
};
