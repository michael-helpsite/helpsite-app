// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  // 1) If user is already logged in and hits "/" or "/login", redirect to /sites/[site_id]/articles (or /articles)
  if (pathname === "/" || pathname === "/login") {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    if (token) {
      const siteId = (token as any)?.site_id;
      const target = siteId ? `/sites/${siteId}/articles` : "/settings/account";
      return NextResponse.redirect(new URL(target, req.url));
    }
    return NextResponse.next();
  }

  // 2) Protect specific paths when not authenticated
  const needsAuth =
    pathname.startsWith("/sites/") || pathname.startsWith("/settings/");

  if (needsAuth) {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    if (!token) {
      const signInUrl = new URL("/", req.url);
      // preserve where they were going
      signInUrl.searchParams.set("callbackUrl", pathname + search);
      return NextResponse.redirect(signInUrl);
    }
  }

  // 3) default: allow
  return NextResponse.next();
}

// Run on ALL app pages except /api, /_next, and static files
export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
