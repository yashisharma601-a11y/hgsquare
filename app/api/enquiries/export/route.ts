import { NextRequest, NextResponse } from "next/server";
import { getAllEnquiries, exportEnquiriesCSV } from "@/lib/enquiries";
import { checkAdminAuthRequest } from "@/lib/auth";

export async function GET(req: NextRequest) {
  if (!checkAdminAuthRequest(req)) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const enquiries = await getAllEnquiries({
    enquiryType: searchParams.get("enquiryType") || undefined,
    status: searchParams.get("status") || undefined,
    search: searchParams.get("search") || undefined,
  });

  const csv = exportEnquiriesCSV(enquiries);

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="hgsquare_enquiries_${new Date().toISOString().split("T")[0]}.csv"`,
    },
  });
}
