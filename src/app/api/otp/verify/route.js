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
      console.error("OTP verification: Token not found", { token, context, mobile });
      return NextResponse.json({ message: "OTP has expired or is invalid. Please request a new OTP." }, { status: 410 });
    }

    if (record.context !== context) {
      console.error("OTP verification: Context mismatch", { 
        expected: record.context, 
        received: context,
        token 
      });
      return NextResponse.json({ message: "OTP context mismatch." }, { status: 403 });
    }

    if (mobile && record.mobile !== mobile) {
      console.error("OTP verification: Mobile mismatch", { 
        expected: record.mobile, 
        received: mobile,
        token 
      });
      return NextResponse.json({ message: "Mobile number mismatch." }, { status: 403 });
    }

    if (Date.now() > record.expiresAt) {
      globalThis.__ambitOtpStore.delete(token);
      console.error("OTP verification: Expired", { 
        expiresAt: record.expiresAt, 
        now: Date.now(),
        token 
      });
      return NextResponse.json({ message: "OTP has expired. Please request a new OTP." }, { status: 410 });
    }

    const hashedValue = crypto.createHash("sha256").update(`${otp}:${token}`).digest("hex");
    if (hashedValue !== record.hashedOtp) {
      console.error("OTP verification: Invalid OTP", { 
        token,
        expectedHash: record.hashedOtp.substring(0, 10) + "...",
        receivedHash: hashedValue.substring(0, 10) + "..."
      });
      return NextResponse.json({ message: "Invalid OTP. Please check and try again." }, { status: 401 });
    }

    globalThis.__ambitOtpStore.delete(token);
    console.log("OTP verification: Success", { token, mobile, context });

    return NextResponse.json({ verified: true });
  } catch (error) {
    console.error("OTP verification failed", error);
    return NextResponse.json({ message: "OTP verification failed." }, { status: 500 });
  }
}

export const dynamic = "force-dynamic";

