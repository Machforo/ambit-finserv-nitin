import { NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  verifyAdminSession,
} from "@/src/lib/auth";

const PUBLIC_ADMIN_PATHS = ["/admin"];

function isPublicAdminPath(pathname) {
  return PUBLIC_ADMIN_PATHS.includes(pathname);
}

export async function middleware(request) {
  const { pathname } = request.nextUrl;

  if (!pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  const sessionToken = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const isPublic = isPublicAdminPath(pathname);

  if (!sessionToken) {
    if (isPublic) {
      return NextResponse.next();
    }

    const loginUrl = new URL("/admin", request.url);
    return NextResponse.redirect(loginUrl);
  }

  try {
    await verifyAdminSession(sessionToken);

    if (isPublic) {
      const dashboardUrl = new URL("/admin/DashboardAmeneties", request.url);
      return NextResponse.redirect(dashboardUrl);
    }

    return NextResponse.next();
  } catch (error) {
    console.error("Admin session verification failed in middleware", error);
    const response = NextResponse.redirect(new URL("/admin", request.url));
    response.cookies.delete(ADMIN_SESSION_COOKIE);
    return response;
  }
}

export const config = {
  matcher: ["/admin/:path*"],
};

