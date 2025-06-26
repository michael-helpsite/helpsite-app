"use client";

import { setCookies, getCookies } from "cookies-next";

/**
 * Sets the active site ID in cookies
 * @param siteId string - The selected site ID
 */
export function setActiveSiteCookie(siteId: string) {
  setCookies("activeSiteId", siteId, {
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: "/", // Ensure it's accessible across the app
  });
}

/**
 * Gets the active site ID from cookies (client side only)
 * @returns string | undefined
 */
export function getActiveSiteCookie(): string | undefined {
  const cookies = getCookies();
  return cookies["activeSiteId"];
}
