import { SignJWT, jwtVerify } from "jose";

const ADMIN_SESSION_COOKIE = "ambit_admin_session";
const DEFAULT_SESSION_DURATION_SECONDS = 60 * 60 * 4; // 4 hours

const encoder = new TextEncoder();

function getSecretKey() {
  const secret = process.env.AUTH_COOKIE_SECRET || "3687gvgdvs7ew7e76352tdfew676t7635tgyeuwiudsvweug32889376yugh";
  if (!secret) {
    throw new Error(
      "AUTH_COOKIE_SECRET environment variable is required for admin authentication."
    );
  }
  return encoder.encode(secret);
}

export async function createAdminSession(payload, options = {}) {
  const secret = getSecretKey();
  const expiresIn =
    options.expiresInSeconds ?? DEFAULT_SESSION_DURATION_SECONDS;

  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${expiresIn}s`)
    .sign(secret);

  return token;
}

export async function verifyAdminSession(token) {
  const secret = getSecretKey();
  const { payload } = await jwtVerify(token, secret);
  return payload;
}

export { ADMIN_SESSION_COOKIE };

