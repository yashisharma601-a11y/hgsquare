import { NextRequest, NextResponse } from "next/server";
import { getEnquiryStats } from "@/lib/enquiries";
import { checkAdminAuthRequest } from "@/lib/auth";

export async function GET(req: NextRequest) {
  if (!checkAdminAuthRequest(req)) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const stats = await getEnquiryStats();
  return NextResponse.json({ stats });
}
