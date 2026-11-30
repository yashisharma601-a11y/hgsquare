import fs from "fs";
import path from "path";
import { PropertyEnquiry, EnquiryStats, EnquiryFilters } from "./types";

const DATA_FILE = path.join(process.cwd(), "data", "enquiries.json");

const sampleInitialEnquiries: PropertyEnquiry[] = [
  {
    id: "enq-sample-001",
    fullName: "Vikramaditya Sharma",
    mobile: "+91 98765 43210",
    email: "vikram.sharma@example.com",
    city: "Meerut",
    contactMethod: "Phone Call",
    enquiryType: "Buying a Property",
    propertyType: "Independent House",
    preferredLocation: "Shastri Nagar",
    budget: "₹80 Lakhs–1 Crore",
    propertySize: "1,800 - 2,200 Sq. Ft.",
    message:
      "Looking for an east-facing duplex luxury house with parking for 2 cars in Shastri Nagar, Meerut. Ready to finalize within 15 days.",
    consent: true,
    status: "New",
    notes: "High intent client. Prefers evening call after 6 PM.",
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 4).toISOString(),
  },
  {
    id: "enq-sample-002",
    fullName: "Ananya Singhal",
    mobile: "+91 91234 56789",
    email: "ananya.singhal@example.com",
    city: "Meerut",
    contactMethod: "WhatsApp",
    enquiryType: "Selling a Property",
    propertyType: "Apartment / Flat",
    preferredLocation: "Modipuram",
    expectedSellingPrice: "₹65 Lakhs",
    propertyArea: "1,450 Sq. Ft. (3 BHK)",
    additionalDescription: "Semi-furnished 3 BHK flat on 4th floor with reserved covered parking and club membership.",
    message:
      "I want to list my 3 BHK apartment in Modipuram for sale through HG Square Realtors. Please schedule a property valuation.",
    consent: true,
    status: "Contacted",
    notes: "Spoke on WhatsApp. Scheduled inspection visit for Saturday.",
    createdAt: new Date(Date.now() - 3600000 * 28).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 20).toISOString(),
  },
  {
    id: "enq-sample-003",
    fullName: "Rajesh Kumar Aggarwal",
    mobile: "+91 99887 76655",
    email: "rajesh.aggarwal@example.com",
    city: "Delhi NCR",
    contactMethod: "Phone Call",
    enquiryType: "Property Investment",
    propertyType: "Commercial Shop",
    preferredLocation: "Ganga Nagar",
    budget: "₹1–2 Crore",
    propertySize: "500 - 1000 Sq. Ft.",
    message: "Interested in high-yield commercial retail properties with strong rental yields in prime Meerut growth corridors.",
    consent: true,
    status: "Converted",
    notes: "Site visit completed. Advanced token processing for commercial retail outlet.",
    createdAt: new Date(Date.now() - 3600000 * 72).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 12).toISOString(),
  },
];

function ensureDataFile(): PropertyEnquiry[] {
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(
        DATA_FILE,
        JSON.stringify(sampleInitialEnquiries, null, 2),
        "utf-8"
      );
      return sampleInitialEnquiries;
    }

    const content = fs.readFileSync(DATA_FILE, "utf-8");
    if (!content.trim()) {
      fs.writeFileSync(
        DATA_FILE,
        JSON.stringify(sampleInitialEnquiries, null, 2),
        "utf-8"
      );
      return sampleInitialEnquiries;
    }

    return JSON.parse(content) as PropertyEnquiry[];
  } catch (error) {
    console.error("Error reading enquiries data file:", error);
    return sampleInitialEnquiries;
  }
}

function saveDataFile(enquiries: PropertyEnquiry[]): boolean {
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(enquiries, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("Error saving enquiries data file:", error);
    return false;
  }
}

export async function getAllEnquiries(
  filters?: EnquiryFilters
): Promise<PropertyEnquiry[]> {
  const enquiries = ensureDataFile();
  let result = [...enquiries];

  if (filters) {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (e) =>
          e.fullName.toLowerCase().includes(q) ||
          e.mobile.toLowerCase().includes(q) ||
          e.email.toLowerCase().includes(q) ||
          (e.preferredLocation && e.preferredLocation.toLowerCase().includes(q)) ||
          (e.propertyType && e.propertyType.toLowerCase().includes(q))
      );
    }

    if (filters.enquiryType && filters.enquiryType !== "all") {
      result = result.filter((e) => e.enquiryType === filters.enquiryType);
    }

    if (filters.status && filters.status !== "all") {
      result = result.filter((e) => e.status === filters.status);
    }

    if (filters.dateFrom) {
      const fromTime = new Date(filters.dateFrom).getTime();
      result = result.filter((e) => new Date(e.createdAt).getTime() >= fromTime);
    }

    if (filters.dateTo) {
      const toTime = new Date(filters.dateTo).getTime() + 86400000;
      result = result.filter((e) => new Date(e.createdAt).getTime() <= toTime);
    }

    if (filters.sortBy === "oldest") {
      result.sort(
        (a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      );
    } else {
      // default: latest first
      result.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }
  } else {
    result.sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  return result;
}

export async function getEnquiryById(
  id: string
): Promise<PropertyEnquiry | null> {
  const enquiries = ensureDataFile();
  const enquiry = enquiries.find((e) => e.id === id);
  return enquiry || null;
}

export async function createEnquiry(
  data: Omit<PropertyEnquiry, "id" | "createdAt" | "updatedAt" | "status">
): Promise<PropertyEnquiry> {
  const enquiries = ensureDataFile();
  const newEnquiry: PropertyEnquiry = {
    ...data,
    id: `enq-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`,
    status: "New",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  enquiries.unshift(newEnquiry);
  saveDataFile(enquiries);
  return newEnquiry;
}

export async function updateEnquiry(
  id: string,
  data: Partial<PropertyEnquiry>
): Promise<PropertyEnquiry | null> {
  const enquiries = ensureDataFile();
  const index = enquiries.findIndex((e) => e.id === id);
  if (index === -1) return null;

  const updated: PropertyEnquiry = {
    ...enquiries[index],
    ...data,
    id, // protect id
    updatedAt: new Date().toISOString(),
  };

  enquiries[index] = updated;
  saveDataFile(enquiries);
  return updated;
}

export async function deleteEnquiry(id: string): Promise<boolean> {
  const enquiries = ensureDataFile();
  const initialLength = enquiries.length;
  const filtered = enquiries.filter((e) => e.id !== id);
  if (filtered.length === initialLength) return false;

  saveDataFile(filtered);
  return true;
}

export async function getEnquiryStats(): Promise<EnquiryStats> {
  const enquiries = ensureDataFile();
  return {
    total: enquiries.length,
    newCount: enquiries.filter((e) => e.status === "New").length,
    contactedCount: enquiries.filter((e) => e.status === "Contacted").length,
    followUpCount: enquiries.filter((e) => e.status === "Follow-up").length,
    inProgressCount: enquiries.filter((e) => e.status === "In Progress").length,
    convertedCount: enquiries.filter((e) => e.status === "Converted").length,
    closedCount: enquiries.filter((e) => e.status === "Closed").length,
  };
}

export function exportEnquiriesCSV(enquiries: PropertyEnquiry[]): string {
  const headers = [
    "ID",
    "Full Name",
    "Mobile",
    "Email",
    "WhatsApp Number",
    "City",
    "Contact Method",
    "Enquiry Type",
    "Property ID",
    "Property Title",
    "Property Type",
    "Preferred Location",
    "Budget",
    "Expected Selling Price",
    "BHK",
    "Property Size",
    "Subject",
    "Site Visit Date",
    "Preferred Contact Time",
    "Status",
    "Source",
    "Date Submitted",
    "Message",
  ];

  const escapeCSV = (val: string | undefined | null) => {
    if (!val) return '""';
    const str = String(val).replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = enquiries.map((e) => [
    escapeCSV(e.id),
    escapeCSV(e.fullName),
    escapeCSV(e.mobile),
    escapeCSV(e.email),
    escapeCSV(e.whatsappNumber),
    escapeCSV(e.city),
    escapeCSV(e.contactMethod),
    escapeCSV(e.enquiryType),
    escapeCSV(e.propertyId),
    escapeCSV(e.propertyTitle),
    escapeCSV(e.propertyType),
    escapeCSV(e.preferredLocation || e.customLocation),
    escapeCSV(e.budget || e.monthlyRentalBudget),
    escapeCSV(e.expectedSellingPrice),
    escapeCSV(e.bhk),
    escapeCSV(e.propertySize),
    escapeCSV(e.subject),
    escapeCSV(e.siteVisitDate),
    escapeCSV(e.preferredContactTime),
    escapeCSV(e.status),
    escapeCSV(e.source || "navbar_contact"),
    escapeCSV(new Date(e.createdAt).toLocaleString("en-IN")),
    escapeCSV(e.message),
  ]);

  return [headers.join(","), ...rows.map((r) => r.join(","))].join("\r\n");
}
