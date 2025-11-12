import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_SESSION_COOKIE, verifyAdminSession } from "@/src/lib/auth";

export async function GET() {
  try {
    const cookieStore = cookies();
    const sessionToken = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;

    if (!sessionToken) {
      return NextResponse.json(
        { authenticated: false },
        { status: 401 }
      );
    }

    const payload = await verifyAdminSession(sessionToken);

    return NextResponse.json({
      authenticated: true,
      token: payload.token ?? null,
      user: payload.user ?? null,
    });
  } catch (error) {
    console.error("Failed to verify admin session", error);
    const response = NextResponse.json(
      { authenticated: false },
      { status: 401 }
    );
    response.cookies.delete(ADMIN_SESSION_COOKIE);
    return response;
  }
}

