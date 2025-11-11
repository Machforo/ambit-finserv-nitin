import crypto from "crypto";
import { NextResponse } from "next/server";

if (!globalThis.__ambitOtpStore) {
  globalThis.__ambitOtpStore = new Map();
}

export async function POST(request) {
  try {
    const body = await request.json();
    const token = body?.token;
    const otp = body?.otp?.trim();
    const mobile = body?.mobile?.trim();
    const context = body?.context ?? "public";

    if (!token || !otp) {
      return NextResponse.json(
        { message: "OTP token and value are required." },
        { status: 400 }
      );
    }

    const record = globalThis.__ambitOtpStore.get(token);
    if (!record) {
      return NextResponse.json({ message: "OTP has expired or is invalid." }, { status: 410 });
    }

    if (record.context !== context) {
      return NextResponse.json({ message: "OTP context mismatch." }, { status: 403 });
    }

    if (mobile && record.mobile !== mobile) {
      return NextResponse.json({ message: "Mobile number mismatch." }, { status: 403 });
    }

    if (Date.now() > record.expiresAt) {
      globalThis.__ambitOtpStore.delete(token);
      return NextResponse.json({ message: "OTP has expired." }, { status: 410 });
    }

    const hashedValue = crypto.createHash("sha256").update(`${otp}:${token}`).digest("hex");
    if (hashedValue !== record.hashedOtp) {
      return NextResponse.json({ message: "Invalid OTP." }, { status: 401 });
    }

    globalThis.__ambitOtpStore.delete(token);

    return NextResponse.json({ verified: true });
  } catch (error) {
    console.error("OTP verification failed", error);
    return NextResponse.json({ message: "OTP verification failed." }, { status: 500 });
  }
}

export const dynamic = "force-dynamic";

