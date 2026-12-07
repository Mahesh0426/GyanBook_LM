import { NextRequest, NextResponse } from "next/server";
import {
  authRoutes,
  isProtectedRoute,
  isUnauthenticatedRoute,
} from "@/features/auth";

// Server-side calls go straight to the API (http://server:8003 in Docker).
// Never use request.nextUrl.origin here: behind Nginx it can resolve to
// https://localhost:<port>, which fails with "ssl wrong version number".
const apiUrl = process.env.API_URL ?? "http://localhost:8080";

// Redirects must point at the public URL, not the container's internal address.
const publicUrl = (path: string, request: NextRequest) =>
  new URL(path, process.env.NEXT_PUBLIC_APP_URL ?? request.url);

//A gatekeeper that runs before a page loads
async function fetchSession(request: NextRequest) {
  const response = await fetch(
    new URL("/api/auth/get-session", apiUrl),
    {
      headers: {
        cookie: request.headers.get("cookie") ?? "",
      },
      cache: "no-store",
    },
  );

  if (!response.ok) {
    return null;
  }

  const data = await response.json();
  return data?.user ? data : null;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const session = await fetchSession(request);

  if (isProtectedRoute(pathname) && !session) {
    const loginUrl = publicUrl(authRoutes.login, request);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (isUnauthenticatedRoute(pathname) && session) {
    return NextResponse.redirect(publicUrl(authRoutes.dashboard, request));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/workspace/:path*", "/login", "/signup"],
};
