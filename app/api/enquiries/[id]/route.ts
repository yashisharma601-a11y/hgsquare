import { NextRequest, NextResponse } from "next/server";
import {
  getEnquiryById,
  updateEnquiry,
  deleteEnquiry,
} from "@/lib/enquiries";
import { checkAdminAuthRequest } from "@/lib/auth";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!checkAdminAuthRequest(req)) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const { id } = await params;
  const enquiry = await getEnquiryById(id);

  if (!enquiry) {
    return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
  }

  return NextResponse.json({ enquiry });
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!checkAdminAuthRequest(req)) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const { id } = await params;

  try {
    const body = await req.json();
    const updated = await updateEnquiry(id, body);

    if (!updated) {
      return NextResponse.json(
        { error: "Enquiry not found or could not be updated" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, enquiry: updated });
  } catch (error) {
    console.error("Update enquiry error:", error);
    return NextResponse.json(
      { error: "Failed to update enquiry" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!checkAdminAuthRequest(req)) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const { id } = await params;
  const success = await deleteEnquiry(id);

  if (!success) {
    return NextResponse.json(
      { error: "Enquiry not found or could not be deleted" },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, message: "Enquiry deleted successfully" });
}
