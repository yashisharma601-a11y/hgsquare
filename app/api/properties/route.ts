import { NextRequest, NextResponse } from "next/server";
import { getAllProperties, createProperty } from "@/lib/properties";
import { checkAdminAuthRequest } from "@/lib/auth";
import { PropertyFilters } from "@/lib/types";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const onlyPublished = searchParams.get("onlyPublished") === "true";

  const filters: PropertyFilters = {
    city: searchParams.get("city") || undefined,
    location: searchParams.get("location") || undefined,
    propertyType: searchParams.get("propertyType") || undefined,
    listingType: searchParams.get("listingType") || undefined,
    status: searchParams.get("status") || undefined,
    bhk: searchParams.get("bhk") || undefined,
    search: searchParams.get("search") || undefined,
    sortBy: (searchParams.get("sortBy") as PropertyFilters["sortBy"]) || undefined,
    minPrice: searchParams.get("minPrice")
      ? Number(searchParams.get("minPrice"))
      : undefined,
    maxPrice: searchParams.get("maxPrice")
      ? Number(searchParams.get("maxPrice"))
      : undefined,
  };

  const properties = await getAllProperties({
    onlyPublished,
    filters,
  });

  return NextResponse.json({ properties });
}

export async function POST(req: NextRequest) {
  if (!checkAdminAuthRequest(req)) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const body = await req.json();

    // Validation
    if (!body.title || !body.price || !body.propertyType || !body.locality) {
      return NextResponse.json(
        { error: "Title, Price, Property Type, and Locality are required." },
        { status: 400 }
      );
    }

    const newProperty = await createProperty({
      propertyId: body.propertyId || undefined,
      isFeatured: Boolean(body.isFeatured),
      title: body.title,
      description: body.description || "",
      propertyType: body.propertyType,
      listingType: body.listingType || "For Sale",
      propertyStatus: body.propertyStatus || "Available",
      isPublished: body.isPublished !== undefined ? body.isPublished : true,

      city: body.city || "Meerut",
      locality: body.locality,
      fullAddress: body.fullAddress || "",
      state: body.state || "Uttar Pradesh",
      pinCode: body.pinCode || "",
      mapUrl: body.mapUrl || "",

      price: Number(body.price),
      isNegotiable: Boolean(body.isNegotiable),
      maintenanceCharges: body.maintenanceCharges || "",
      bookingAmount: body.bookingAmount || "",

      bedrooms: body.bedrooms || "3 BHK",
      bathrooms: Number(body.bathrooms || 1),
      balconies: Number(body.balconies || 0),
      builtUpArea: Number(body.builtUpArea || 0),
      carpetArea: body.carpetArea ? Number(body.carpetArea) : undefined,
      plotArea: body.plotArea || "",
      propertyAge: body.propertyAge || "",
      floorNumber: body.floorNumber || "",
      totalFloors: body.totalFloors || "",
      furnishing: body.furnishing || "Semi-Furnished",
      parking: body.parking || "Available",
      facing: body.facing || "East",
      possession: body.possession || "Ready to Move",
      ownershipType: body.ownershipType || "Freehold",

      amenities: Array.isArray(body.amenities) ? body.amenities : [],
      images: Array.isArray(body.images) && body.images.length > 0
        ? body.images
        : [
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
          ],
      featuredImage:
        body.featuredImage ||
        (Array.isArray(body.images) && body.images.length > 0
          ? body.images[0]
          : "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"),

      contactPerson: body.contactPerson || "HG Square Realtors",
      contactPhone: body.contactPhone || "+91 [Contact Number]",
      contactEmail: body.contactEmail || "info@hgsquarerealtors.com",

      isSampleDemo: false,
    });

    return NextResponse.json({ success: true, property: newProperty }, { status: 201 });
  } catch (error) {
    console.error("Create property error:", error);
    return NextResponse.json(
      { error: "Failed to create property" },
      { status: 500 }
    );
  }
}
