import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_SESSION_COOKIE, createAdminSession } from "@/src/lib/auth";
import apiUrls, { apiBaseUrl } from "@/src/apis/urls";

export async function POST(request) {
  try {
    const body = await request.json();

    const upstreamResponse = await fetch(
      `${apiBaseUrl}${apiUrls.auth.authLogin}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: body?.email,
          password: body?.password,
        }),
      }
    );

    const result = await upstreamResponse.json();

    if (!upstreamResponse.ok || !result?.success || !result?.token) {
      return NextResponse.json(
        {
          success: false,
          message: result?.message ?? "Invalid credentials",
        },
        { status: 401 }
      );
    }

    const sessionToken = await createAdminSession({
      token: result.token,
      user: result.user ?? null,
    });

    const response = NextResponse.json({
      success: true,
      token: result.token,
      user: result.user ?? null,
    });

    const maxAgeSeconds = 60 * 60 * 4; // 4 hours

    response.cookies.set({
      name: ADMIN_SESSION_COOKIE,
      value: sessionToken,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: maxAgeSeconds,
    });

    return response;
  } catch (error) {
    console.error("Admin login failed", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to login at the moment. Please try again.",
      },
      { status: 500 }
    );
  }
}

