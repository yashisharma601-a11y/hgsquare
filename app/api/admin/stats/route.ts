import { NextRequest, NextResponse } from "next/server";
import { getAdminStats } from "@/lib/properties";
import { checkAdminAuthRequest } from "@/lib/auth";

export async function GET(req: NextRequest) {
  if (!checkAdminAuthRequest(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const stats = await getAdminStats();
  return NextResponse.json({ stats });
}
