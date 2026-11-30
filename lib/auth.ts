import { cookies } from "next/headers";
import { NextRequest } from "next/server";

export const ADMIN_COOKIE_NAME = "hg_admin_session";
// Hardcoded salt for standard token creation/validation
const TOKEN_SECRET = "hgsquare_luxury_realtors_admin_auth_key_2026";

export const DEFAULT_ADMIN = {
  username: "admin",
  password: "admin@hgsquare2026",
  role: "super_admin",
};

export function generateToken(username: string): string {
  const timestamp = Date.now();
  const payload = Buffer.from(
    JSON.stringify({ username, timestamp, role: "super_admin" })
  ).toString("base64");
  return `${payload}.${Buffer.from(TOKEN_SECRET).toString("base64")}`;
}

export function isValidToken(token: string | undefined | null): boolean {
  if (!token) return false;
  try {
    const parts = token.split(".");
    if (parts.length !== 2) return false;
    const [payloadB64, secretB64] = parts;
    const expectedSecret = Buffer.from(TOKEN_SECRET).toString("base64");
    if (secretB64 !== expectedSecret) return false;

    const payload = JSON.parse(
      Buffer.from(payloadB64, "base64").toString("utf-8")
    );
    if (!payload.username || payload.role !== "super_admin") return false;

    // Optional 7-day expiration check
    const maxAge = 7 * 24 * 60 * 60 * 1000;
    if (Date.now() - payload.timestamp > maxAge) return false;

    return true;
  } catch {
    return false;
  }
}

export async function checkAdminAuth(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return isValidToken(token);
}

export function checkAdminAuthRequest(req: NextRequest): boolean {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  return isValidToken(token);
}
