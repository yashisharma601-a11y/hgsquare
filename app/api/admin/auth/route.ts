import { NextRequest, NextResponse } from "next/server";
import {
  DEFAULT_ADMIN,
  generateToken,
  isValidToken,
  ADMIN_COOKIE_NAME,
} from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const { username, password } = await req.json();

    if (
      username === DEFAULT_ADMIN.username &&
      password === DEFAULT_ADMIN.password
    ) {
      const token = generateToken(username);
      const res = NextResponse.json({
        success: true,
        message: "Authenticated successfully",
        user: { username, role: DEFAULT_ADMIN.role },
      });

      res.cookies.set({
        name: ADMIN_COOKIE_NAME,
        value: token,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 7 * 24 * 60 * 60, // 7 days
      });

      return res;
    }

    return NextResponse.json(
      { success: false, message: "Invalid username or password" },
      { status: 401 }
    );
  } catch (error) {
    console.error("Auth error:", error);
    return NextResponse.json(
      { success: false, message: "Authentication failed" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  const isAuth = isValidToken(token);

  if (isAuth) {
    return NextResponse.json({
      authenticated: true,
      user: { username: DEFAULT_ADMIN.username, role: DEFAULT_ADMIN.role },
    });
  }

  return NextResponse.json({ authenticated: false }, { status: 401 });
}

export async function DELETE() {
  const res = NextResponse.json({
    success: true,
    message: "Logged out successfully",
  });
  res.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: "",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}
