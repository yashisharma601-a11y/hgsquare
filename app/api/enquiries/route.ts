import { NextRequest, NextResponse } from "next/server";
import {
  getAllEnquiries,
  createEnquiry,
} from "@/lib/enquiries";
import { checkAdminAuthRequest } from "@/lib/auth";
import { EnquiryFilters } from "@/lib/types";

// Email regex validation
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Mobile regex validation (supports Indian format with optional +91 and 10 digits)
const PHONE_REGEX = /^(\+91[\-\s]?)?[0]?(91)?[6789]\d{9}$/;

export async function GET(req: NextRequest) {
  if (!checkAdminAuthRequest(req)) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const filters: EnquiryFilters = {
    search: searchParams.get("search") || undefined,
    enquiryType: searchParams.get("enquiryType") || undefined,
    status: searchParams.get("status") || undefined,
    dateFrom: searchParams.get("dateFrom") || undefined,
    dateTo: searchParams.get("dateTo") || undefined,
    sortBy: (searchParams.get("sortBy") as EnquiryFilters["sortBy"]) || undefined,
  };

  const enquiries = await getAllEnquiries(filters);
  return NextResponse.json({ enquiries });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Honeypot check for spam protection
    if (body.website_url) {
      // Spam bot filled hidden field
      return NextResponse.json(
        { error: "Spam detected." },
        { status: 400 }
      );
    }

    // 2. Validate Required Fields
    const {
      fullName,
      mobile,
      email,
      whatsappNumber,
      city,
      contactMethod,
      enquiryType,
      propertyId,
      propertyTitle,
      propertyType,
      preferredLocation,
      customLocation,
      budget,
      propertySize,
      bhk,
      expectedSellingPrice,
      propertyArea,
      additionalDescription,
      monthlyRentalBudget,
      subject,
      message,
      siteVisitDate,
      preferredContactTime,
      consent,
      source,
    } = body;

    const errors: Record<string, string> = {};

    if (!fullName || typeof fullName !== "string" || fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name (at least 2 characters).";
    }

    if (!mobile || typeof mobile !== "string") {
      errors.mobile = "Please provide your mobile number.";
    } else {
      const cleanPhone = mobile.replace(/[\s\-\(\)]/g, "");
      if (cleanPhone.length < 10) {
        errors.mobile = "Please enter a valid 10-digit mobile number.";
      }
    }

    // Email validation (optional in quick popup, validated if entered)
    if (email && typeof email === "string" && email.trim().length > 0) {
      if (!EMAIL_REGEX.test(email.trim())) {
        errors.email = "Please enter a valid email address.";
      }
    }

    if (!enquiryType) {
      errors.enquiryType = "Please select an enquiry type.";
    }

    // Message validation: default if blank
    const sanitizedMessage =
      message && typeof message === "string" && message.trim().length > 0
        ? message.trim()
        : `Website enquiry regarding ${enquiryType || "Property"}.`;

    if (consent === false) {
      errors.consent = "Please agree to be contacted by HG Square Realtors.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { error: "Validation failed", errors },
        { status: 422 }
      );
    }

    // 3. Persist Enquiry
    const newEnquiry = await createEnquiry({
      fullName: fullName.trim(),
      mobile: mobile.trim(),
      email: email && typeof email === "string" && email.trim() ? email.trim().toLowerCase() : "not-provided@client.local",
      whatsappNumber: whatsappNumber ? whatsappNumber.trim() : undefined,
      city: city && city.trim() ? city.trim() : "Meerut",
      contactMethod: contactMethod || "Call",
      enquiryType,
      propertyId: propertyId || undefined,
      propertyTitle: propertyTitle || undefined,
      propertyType: propertyType || undefined,
      preferredLocation: preferredLocation || customLocation || undefined,
      customLocation: customLocation || undefined,
      budget: budget || undefined,
      propertySize: propertySize || undefined,
      bhk: bhk || undefined,
      expectedSellingPrice: expectedSellingPrice || undefined,
      propertyArea: propertyArea || undefined,
      additionalDescription: additionalDescription || undefined,
      monthlyRentalBudget: monthlyRentalBudget || undefined,
      subject: subject ? subject.trim() : undefined,
      message: sanitizedMessage,
      siteVisitDate: siteVisitDate || undefined,
      preferredContactTime: preferredContactTime || "Anytime",
      consent: true,
      source: source || "navbar_contact",
    });

    const successMessage =
      "Thank you for contacting HG Square Realtors! Our team will get in touch with you shortly.";

    return NextResponse.json(
      {
        success: true,
        message: successMessage,
        enquiry: newEnquiry,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Enquiry creation error:", error);
    return NextResponse.json(
      { error: "Failed to process enquiry. Please try again." },
      { status: 500 }
    );
  }
}
