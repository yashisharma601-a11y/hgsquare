import { NextRequest, NextResponse } from "next/server";
import {
  getPropertyById,
  updateProperty,
  deleteProperty,
} from "@/lib/properties";
import { checkAdminAuthRequest } from "@/lib/auth";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const property = await getPropertyById(id);

  if (!property) {
    return NextResponse.json({ error: "Property not found" }, { status: 404 });
  }

  return NextResponse.json({ property });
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
    const updated = await updateProperty(id, body);

    if (!updated) {
      return NextResponse.json(
        { error: "Property not found or could not be updated" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, property: updated });
  } catch (error) {
    console.error("Update property error:", error);
    return NextResponse.json(
      { error: "Failed to update property" },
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
  const success = await deleteProperty(id);

  if (!success) {
    return NextResponse.json(
      { error: "Property not found or could not be deleted" },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, message: "Property deleted" });
}
