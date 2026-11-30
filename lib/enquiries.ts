import { query } from "./db";
import { PropertyEnquiry, EnquiryStats, EnquiryFilters } from "./types";
import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "enquiries.json");

// Helper to map snake_case SQL row to PropertyEnquiry
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapRowToEnquiry(row: any): PropertyEnquiry {
  return {
    id: row.id,
    fullName: row.full_name,
    mobile: row.mobile,
    email: row.email || "",
    whatsappNumber: row.whatsapp_number || undefined,
    city: row.city || "Meerut",
    contactMethod: row.contact_method || "Phone Call",
    enquiryType: row.enquiry_type,
    propertyId: row.property_id || undefined,
    propertyTitle: row.property_title || undefined,
    propertyType: row.property_type || undefined,
    preferredLocation: row.preferred_location || undefined,
    customLocation: row.custom_location || undefined,
    budget: row.budget || undefined,
    propertySize: row.property_size || undefined,
    bhk: row.bhk || undefined,
    expectedSellingPrice: row.expected_selling_price || undefined,
    propertyArea: row.property_area || undefined,
    additionalDescription: row.additional_description || undefined,
    monthlyRentalBudget: row.monthly_rental_budget || undefined,
    subject: row.subject || undefined,
    message: row.message || "",
    siteVisitDate: row.site_visit_date || undefined,
    preferredContactTime: row.preferred_contact_time || "Anytime",
    consent: Boolean(row.consent ?? true),
    status: row.status || "New",
    notes: row.notes || undefined,
    source: row.source || "website",
    createdAt:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : String(row.created_at || new Date().toISOString()),
    updatedAt:
      row.updated_at instanceof Date
        ? row.updated_at.toISOString()
        : String(row.updated_at || new Date().toISOString()),
  };
}

function getJsonFallback(): PropertyEnquiry[] {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, "utf-8");
      if (raw.trim()) {
        return JSON.parse(raw);
      }
    }
  } catch (err) {
    console.error("JSON fallback error:", err);
  }
  return [];
}

export async function getAllEnquiries(
  filters?: EnquiryFilters
): Promise<PropertyEnquiry[]> {
  try {
    const conditions: string[] = [];
    const values: unknown[] = [];
    let paramIndex = 1;

    if (filters) {
      if (filters.search) {
        const q = `%${filters.search.toLowerCase()}%`;
        conditions.push(`(
          LOWER(full_name) LIKE $${paramIndex} OR
          LOWER(mobile) LIKE $${paramIndex} OR
          LOWER(COALESCE(email, '')) LIKE $${paramIndex} OR
          LOWER(COALESCE(preferred_location, '')) LIKE $${paramIndex} OR
          LOWER(COALESCE(property_type, '')) LIKE $${paramIndex}
        )`);
        values.push(q);
        paramIndex++;
      }

      if (filters.enquiryType && filters.enquiryType !== "all") {
        conditions.push(`enquiry_type = $${paramIndex}`);
        values.push(filters.enquiryType);
        paramIndex++;
      }

      if (filters.status && filters.status !== "all") {
        conditions.push(`status = $${paramIndex}`);
        values.push(filters.status);
        paramIndex++;
      }

      if (filters.dateFrom) {
        conditions.push(`created_at >= $${paramIndex}`);
        values.push(new Date(filters.dateFrom));
        paramIndex++;
      }

      if (filters.dateTo) {
        const toDate = new Date(filters.dateTo);
        toDate.setDate(toDate.getDate() + 1);
        conditions.push(`created_at <= $${paramIndex}`);
        values.push(toDate);
        paramIndex++;
      }
    }

    const orderBy =
      filters?.sortBy === "oldest" ? "ORDER BY created_at ASC" : "ORDER BY created_at DESC";

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const sql = `SELECT * FROM enquiries ${whereClause} ${orderBy};`;

    const res = await query(sql, values);
    return res.rows.map(mapRowToEnquiry);
  } catch (error) {
    console.error("PostgreSQL getAllEnquiries error, falling back to JSON:", error);
    let result = getJsonFallback();
    if (filters) {
      if (filters.search) {
        const q = filters.search.toLowerCase();
        result = result.filter(
          (e) =>
            e.fullName.toLowerCase().includes(q) ||
            e.mobile.toLowerCase().includes(q) ||
            e.email.toLowerCase().includes(q)
        );
      }
      if (filters.enquiryType && filters.enquiryType !== "all") {
        result = result.filter((e) => e.enquiryType === filters.enquiryType);
      }
      if (filters.status && filters.status !== "all") {
        result = result.filter((e) => e.status === filters.status);
      }
    }
    return result;
  }
}

export async function getEnquiryById(
  id: string
): Promise<PropertyEnquiry | null> {
  try {
    const res = await query("SELECT * FROM enquiries WHERE id = $1 LIMIT 1;", [id]);
    if (res.rows.length > 0) {
      return mapRowToEnquiry(res.rows[0]);
    }
    return null;
  } catch (error) {
    console.error("PostgreSQL getEnquiryById error:", error);
    const list = getJsonFallback();
    return list.find((e) => e.id === id) || null;
  }
}

export async function createEnquiry(
  data: Omit<PropertyEnquiry, "id" | "createdAt" | "updatedAt" | "status">
): Promise<PropertyEnquiry> {
  const autoId = `enq-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`;
  const now = new Date().toISOString();

  try {
    const sql = `
      INSERT INTO enquiries (
        id, full_name, mobile, email, whatsapp_number, city, contact_method,
        enquiry_type, property_id, property_title, property_type, preferred_location,
        custom_location, budget, property_size, bhk, expected_selling_price, property_area,
        additional_description, monthly_rental_budget, subject, message, site_visit_date,
        preferred_contact_time, consent, status, notes, source, created_at, updated_at
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7,
        $8, $9, $10, $11, $12, $13,
        $14, $15, $16, $17, $18, $19,
        $20, $21, $22, $23, $24, $25,
        $26, $27, $28, $29, $30
      ) RETURNING *;
    `;

    const values = [
      autoId,
      data.fullName,
      data.mobile,
      data.email || null,
      data.whatsappNumber || null,
      data.city || "Meerut",
      data.contactMethod || "Phone Call",
      data.enquiryType,
      data.propertyId || null,
      data.propertyTitle || null,
      data.propertyType || null,
      data.preferredLocation || null,
      data.customLocation || null,
      data.budget || null,
      data.propertySize || null,
      data.bhk || null,
      data.expectedSellingPrice || null,
      data.propertyArea || null,
      data.additionalDescription || null,
      data.monthlyRentalBudget || null,
      data.subject || null,
      data.message || "",
      data.siteVisitDate || null,
      data.preferredContactTime || "Anytime",
      data.consent ?? true,
      "New",
      data.notes || null,
      data.source || "website",
      now,
      now,
    ];

    const res = await query(sql, values);
    const created = mapRowToEnquiry(res.rows[0]);

    // Keep JSON fallback updated
    try {
      const list = getJsonFallback();
      list.unshift(created);
      fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2), "utf-8");
    } catch (e) {
      console.error("Sync to JSON fallback error:", e);
    }

    return created;
  } catch (error) {
    console.error("PostgreSQL createEnquiry error:", error);
    throw error;
  }
}

export async function updateEnquiry(
  id: string,
  data: Partial<PropertyEnquiry>
): Promise<PropertyEnquiry | null> {
  try {
    const fields: string[] = [];
    const values: unknown[] = [];
    let paramIndex = 1;

    const columnMapping: Record<string, string> = {
      fullName: "full_name",
      mobile: "mobile",
      email: "email",
      whatsappNumber: "whatsapp_number",
      city: "city",
      contactMethod: "contact_method",
      enquiryType: "enquiry_type",
      status: "status",
      notes: "notes",
      message: "message",
    };

    for (const [key, val] of Object.entries(data)) {
      if (key === "id" || key === "createdAt") continue;
      const col = columnMapping[key];
      if (col && val !== undefined) {
        fields.push(`${col} = $${paramIndex}`);
        values.push(val);
        paramIndex++;
      }
    }

    fields.push(`updated_at = NOW()`);
    values.push(id);

    const sql = `
      UPDATE enquiries
      SET ${fields.join(", ")}
      WHERE id = $${paramIndex}
      RETURNING *;
    `;

    const res = await query(sql, values);
    if (res.rows.length === 0) return null;

    const updated = mapRowToEnquiry(res.rows[0]);

    // Keep JSON fallback in sync
    try {
      const list = getJsonFallback();
      const idx = list.findIndex((e) => e.id === id);
      if (idx !== -1) {
        list[idx] = updated;
        fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2), "utf-8");
      }
    } catch (e) {
      console.error("Sync to JSON fallback error on enquiry update:", e);
    }

    return updated;
  } catch (error) {
    console.error("PostgreSQL updateEnquiry error:", error);
    throw error;
  }
}

export async function deleteEnquiry(id: string): Promise<boolean> {
  try {
    const res = await query("DELETE FROM enquiries WHERE id = $1 RETURNING id;", [id]);
    const deleted = res.rows.length > 0;

    try {
      const list = getJsonFallback();
      const filtered = list.filter((e) => e.id !== id);
      if (filtered.length !== list.length) {
        fs.writeFileSync(DATA_FILE, JSON.stringify(filtered, null, 2), "utf-8");
      }
    } catch (e) {
      console.error("Sync to JSON fallback error on enquiry delete:", e);
    }

    return deleted;
  } catch (error) {
    console.error("PostgreSQL deleteEnquiry error:", error);
    throw error;
  }
}

export async function getEnquiryStats(): Promise<EnquiryStats> {
  try {
    const res = await query<{
      total: string;
      new_count: string;
      contacted_count: string;
      follow_up_count: string;
      in_progress_count: string;
      converted_count: string;
      closed_count: string;
    }>(`
      SELECT
        COUNT(*)::text AS total,
        COUNT(*) FILTER (WHERE status = 'New')::text AS new_count,
        COUNT(*) FILTER (WHERE status = 'Contacted')::text AS contacted_count,
        COUNT(*) FILTER (WHERE status = 'Follow-up')::text AS follow_up_count,
        COUNT(*) FILTER (WHERE status = 'In Progress')::text AS in_progress_count,
        COUNT(*) FILTER (WHERE status = 'Converted')::text AS converted_count,
        COUNT(*) FILTER (WHERE status = 'Closed')::text AS closed_count
      FROM enquiries;
    `);

    const row = res.rows[0];
    return {
      total: parseInt(row?.total || "0", 10),
      newCount: parseInt(row?.new_count || "0", 10),
      contactedCount: parseInt(row?.contacted_count || "0", 10),
      followUpCount: parseInt(row?.follow_up_count || "0", 10),
      inProgressCount: parseInt(row?.in_progress_count || "0", 10),
      convertedCount: parseInt(row?.converted_count || "0", 10),
      closedCount: parseInt(row?.closed_count || "0", 10),
    };
  } catch (error) {
    console.error("PostgreSQL getEnquiryStats error:", error);
    const list = getJsonFallback();
    return {
      total: list.length,
      newCount: list.filter((e) => e.status === "New").length,
      contactedCount: list.filter((e) => e.status === "Contacted").length,
      followUpCount: list.filter((e) => e.status === "Follow-up").length,
      inProgressCount: list.filter((e) => e.status === "In Progress").length,
      convertedCount: list.filter((e) => e.status === "Converted").length,
      closedCount: list.filter((e) => e.status === "Closed").length,
    };
  }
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
