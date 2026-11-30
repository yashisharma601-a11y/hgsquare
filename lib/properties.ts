import { query } from "./db";
import { Property, AdminStats, PropertyFilters } from "./types";
import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "properties.json");

// Helper: map a PostgreSQL row (snake_case) to Property interface (camelCase)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapRowToProperty(row: any): Property {
  return {
    id: row.id,
    propertyId: row.property_id || undefined,
    slug: row.slug || undefined,
    isFeatured: Boolean(row.is_featured),
    title: row.title,
    description: row.description || "",
    propertyType: row.property_type,
    listingType: row.listing_type,
    propertyStatus: row.property_status || "Available",
    isPublished: Boolean(row.is_published),
    city: row.city,
    locality: row.locality,
    fullAddress: row.full_address,
    state: row.state,
    pinCode: row.pin_code,
    mapUrl: row.map_url || undefined,
    price: Number(row.price),
    isNegotiable: Boolean(row.is_negotiable),
    maintenanceCharges: row.maintenance_charges || undefined,
    bookingAmount: row.booking_amount || undefined,
    bedrooms: row.bedrooms || "",
    bathrooms: Number(row.bathrooms || 1),
    balconies: Number(row.balconies || 0),
    builtUpArea: Number(row.built_up_area),
    carpetArea: row.carpet_area ? Number(row.carpet_area) : undefined,
    plotArea: row.plot_area || "N/A",
    propertyAge: row.property_age || "New",
    floorNumber: row.floor_number || "Ground Floor",
    totalFloors: row.total_floors || "1 Floor",
    furnishing: row.furnishing || "Unfurnished",
    parking: row.parking || "Available",
    facing: row.facing || "North",
    possession: row.possession || "Ready to Move",
    ownershipType: row.ownership_type || "Freehold",
    amenities: Array.isArray(row.amenities)
      ? row.amenities
      : typeof row.amenities === "string"
      ? JSON.parse(row.amenities)
      : [],
    images: Array.isArray(row.images)
      ? row.images
      : typeof row.images === "string"
      ? JSON.parse(row.images)
      : [],
    featuredImage: row.featured_image || (Array.isArray(row.images) && row.images[0]) || "",
    contactPerson: row.contact_person || "HG Square Realtors",
    contactPhone: row.contact_phone || "+91 98765 43210",
    contactEmail: row.contact_email || "info@hgsquarerealtors.com",
    isSampleDemo: Boolean(row.is_sample_demo),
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

// Fallback JSON reader in case DB is unreachable
function getJsonFallback(): Property[] {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, "utf-8");
      if (raw.trim()) {
        return JSON.parse(raw);
      }
    }
  } catch (err) {
    console.error("JSON fallback read error:", err);
  }
  return [];
}

export async function getAllProperties(options?: {
  onlyPublished?: boolean;
  filters?: PropertyFilters;
}): Promise<Property[]> {
  try {
    const conditions: string[] = [];
    const values: unknown[] = [];
    let paramIndex = 1;

    if (options?.onlyPublished) {
      conditions.push(`is_published = true`);
    }

    const { filters } = options || {};
    if (filters) {
      if (filters.location && filters.location.trim() !== "") {
        const loc = `%${filters.location.trim().toLowerCase()}%`;
        conditions.push(`(
          LOWER(city) LIKE $${paramIndex} OR
          LOWER(locality) LIKE $${paramIndex} OR
          LOWER(full_address) LIKE $${paramIndex} OR
          LOWER(title) LIKE $${paramIndex}
        )`);
        values.push(loc);
        paramIndex++;
      }

      if (filters.city && filters.city !== "all" && filters.city !== "All Locations") {
        conditions.push(`LOWER(city) = LOWER($${paramIndex})`);
        values.push(filters.city);
        paramIndex++;
      }

      if (filters.propertyType && filters.propertyType !== "all") {
        conditions.push(`LOWER(property_type) LIKE LOWER($${paramIndex})`);
        values.push(`%${filters.propertyType}%`);
        paramIndex++;
      }

      if (filters.listingType && filters.listingType !== "all") {
        conditions.push(`listing_type = $${paramIndex}`);
        values.push(filters.listingType);
        paramIndex++;
      }

      if (filters.status && filters.status !== "all") {
        conditions.push(`property_status = $${paramIndex}`);
        values.push(filters.status);
        paramIndex++;
      }

      if (filters.bhk && filters.bhk !== "all") {
        conditions.push(`LOWER(bedrooms) LIKE LOWER($${paramIndex})`);
        values.push(`%${filters.bhk}%`);
        paramIndex++;
      }

      if (filters.minPrice !== undefined) {
        conditions.push(`price >= $${paramIndex}`);
        values.push(filters.minPrice);
        paramIndex++;
      }

      if (filters.maxPrice !== undefined) {
        conditions.push(`price <= $${paramIndex}`);
        values.push(filters.maxPrice);
        paramIndex++;
      }

      if (filters.search) {
        const s = `%${filters.search.toLowerCase()}%`;
        conditions.push(`(
          LOWER(title) LIKE $${paramIndex} OR
          LOWER(locality) LIKE $${paramIndex} OR
          LOWER(city) LIKE $${paramIndex} OR
          LOWER(property_type) LIKE $${paramIndex} OR
          LOWER(COALESCE(property_id, '')) LIKE $${paramIndex}
        )`);
        values.push(s);
        paramIndex++;
      }
    }

    let orderBy = "ORDER BY created_at DESC";
    if (filters?.sortBy === "price-asc") {
      orderBy = "ORDER BY price ASC";
    } else if (filters?.sortBy === "price-desc") {
      orderBy = "ORDER BY price DESC";
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const sql = `SELECT * FROM properties ${whereClause} ${orderBy};`;

    const res = await query(sql, values);
    return res.rows.map(mapRowToProperty);
  } catch (error) {
    console.error("PostgreSQL getAllProperties error, falling back to JSON:", error);
    let result = getJsonFallback();
    if (options?.onlyPublished) {
      result = result.filter((p) => p.isPublished);
    }
    return result;
  }
}

export async function getPropertyById(id: string): Promise<Property | null> {
  try {
    const res = await query(
      "SELECT * FROM properties WHERE id = $1 OR property_id = $1 OR slug = $1 LIMIT 1;",
      [id]
    );
    if (res.rows.length > 0) {
      return mapRowToProperty(res.rows[0]);
    }
    return null;
  } catch (error) {
    console.error("PostgreSQL getPropertyById error:", error);
    const fallback = getJsonFallback();
    return fallback.find((p) => p.id === id || p.propertyId === id || p.slug === id) || null;
  }
}

export async function createProperty(
  data: Omit<Property, "id" | "createdAt" | "updatedAt"> & { id?: string }
): Promise<Property> {
  const cityCode = data.city ? data.city.slice(0, 3).toUpperCase() : "PRP";
  const randomSuffix = Math.floor(100 + Math.random() * 900);
  const autoId = data.id || `prop-${data.city.toLowerCase()}-${Date.now().toString().slice(-4)}`;
  const autoPropertyId = data.propertyId || `HG-${cityCode}-${randomSuffix}`;
  const now = new Date().toISOString();

  try {
    const sql = `
      INSERT INTO properties (
        id, property_id, slug, title, description, property_type, listing_type,
        property_status, is_published, is_featured, city, locality, full_address,
        state, pin_code, map_url, price, is_negotiable, maintenance_charges,
        booking_amount, bedrooms, bathrooms, balconies, built_up_area, carpet_area,
        plot_area, property_age, floor_number, total_floors, furnishing, parking,
        facing, possession, ownership_type, amenities, images, featured_image,
        contact_person, contact_phone, contact_email, is_sample_demo, created_at, updated_at
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7,
        $8, $9, $10, $11, $12, $13,
        $14, $15, $16, $17, $18, $19,
        $20, $21, $22, $23, $24, $25,
        $26, $27, $28, $29, $30, $31,
        $32, $33, $34, $35, $36, $37,
        $38, $39, $40, $41, $42, $43
      ) RETURNING *;
    `;

    const values = [
      autoId,
      autoPropertyId,
      data.slug || null,
      data.title,
      data.description || "",
      data.propertyType,
      data.listingType,
      data.propertyStatus || "Available",
      data.isPublished ?? true,
      data.isFeatured ?? false,
      data.city,
      data.locality,
      data.fullAddress,
      data.state || "Uttar Pradesh",
      data.pinCode || "201301",
      data.mapUrl || null,
      data.price,
      data.isNegotiable ?? true,
      data.maintenanceCharges || null,
      data.bookingAmount || null,
      data.bedrooms || "",
      data.bathrooms || 1,
      data.balconies || 0,
      data.builtUpArea,
      data.carpetArea || null,
      data.plotArea || "N/A",
      data.propertyAge || "New",
      data.floorNumber || "Ground Floor",
      data.totalFloors || "1 Floor",
      data.furnishing || "Unfurnished",
      data.parking || "Available",
      data.facing || "North",
      data.possession || "Ready to Move",
      data.ownershipType || "Freehold",
      JSON.stringify(data.amenities || []),
      JSON.stringify(data.images || []),
      data.featuredImage || data.images?.[0] || "",
      data.contactPerson || "HG Square Realtors",
      data.contactPhone || "+91 98765 43210",
      data.contactEmail || "info@hgsquarerealtors.com",
      data.isSampleDemo ?? false,
      now,
      now,
    ];

    const res = await query(sql, values);
    const created = mapRowToProperty(res.rows[0]);

    // Keep JSON fallback updated
    try {
      const existing = getJsonFallback();
      existing.unshift(created);
      fs.writeFileSync(DATA_FILE, JSON.stringify(existing, null, 2), "utf-8");
    } catch (e) {
      console.error("Sync to JSON fallback error:", e);
    }

    return created;
  } catch (error) {
    console.error("PostgreSQL createProperty error:", error);
    throw error;
  }
}

export async function updateProperty(
  id: string,
  data: Partial<Property>
): Promise<Property | null> {
  try {
    const fields: string[] = [];
    const values: unknown[] = [];
    let paramIndex = 1;

    const columnMapping: Record<keyof Property, string> = {
      id: "id",
      propertyId: "property_id",
      slug: "slug",
      isFeatured: "is_featured",
      title: "title",
      description: "description",
      propertyType: "property_type",
      listingType: "listing_type",
      propertyStatus: "property_status",
      isPublished: "is_published",
      city: "city",
      locality: "locality",
      fullAddress: "full_address",
      state: "state",
      pinCode: "pin_code",
      mapUrl: "map_url",
      price: "price",
      isNegotiable: "is_negotiable",
      maintenanceCharges: "maintenance_charges",
      bookingAmount: "booking_amount",
      bedrooms: "bedrooms",
      bathrooms: "bathrooms",
      balconies: "balconies",
      builtUpArea: "built_up_area",
      carpetArea: "carpet_area",
      plotArea: "plot_area",
      propertyAge: "property_age",
      floorNumber: "floor_number",
      totalFloors: "total_floors",
      furnishing: "furnishing",
      parking: "parking",
      facing: "facing",
      possession: "possession",
      ownershipType: "ownership_type",
      amenities: "amenities",
      images: "images",
      featuredImage: "featured_image",
      contactPerson: "contact_person",
      contactPhone: "contact_phone",
      contactEmail: "contact_email",
      isSampleDemo: "is_sample_demo",
      createdAt: "created_at",
      updatedAt: "updated_at",
    };

    for (const [key, val] of Object.entries(data)) {
      if (key === "id" || key === "createdAt") continue;
      const col = columnMapping[key as keyof Property];
      if (col && val !== undefined) {
        if (key === "amenities" || key === "images") {
          fields.push(`${col} = $${paramIndex}::jsonb`);
          values.push(JSON.stringify(val));
        } else {
          fields.push(`${col} = $${paramIndex}`);
          values.push(val);
        }
        paramIndex++;
      }
    }

    fields.push(`updated_at = NOW()`);
    values.push(id);

    const sql = `
      UPDATE properties
      SET ${fields.join(", ")}
      WHERE id = $${paramIndex} OR property_id = $${paramIndex}
      RETURNING *;
    `;

    const res = await query(sql, values);
    if (res.rows.length === 0) return null;

    const updated = mapRowToProperty(res.rows[0]);

    // Keep JSON fallback in sync
    try {
      const existing = getJsonFallback();
      const idx = existing.findIndex((p) => p.id === id || p.propertyId === id);
      if (idx !== -1) {
        existing[idx] = updated;
        fs.writeFileSync(DATA_FILE, JSON.stringify(existing, null, 2), "utf-8");
      }
    } catch (e) {
      console.error("Sync to JSON fallback error on update:", e);
    }

    return updated;
  } catch (error) {
    console.error("PostgreSQL updateProperty error:", error);
    throw error;
  }
}

export async function deleteProperty(id: string): Promise<boolean> {
  try {
    const res = await query(
      "DELETE FROM properties WHERE id = $1 OR property_id = $1 RETURNING id;",
      [id]
    );

    const deleted = res.rows.length > 0;

    // Keep JSON fallback in sync
    try {
      const existing = getJsonFallback();
      const filtered = existing.filter((p) => p.id !== id && p.propertyId !== id);
      if (filtered.length !== existing.length) {
        fs.writeFileSync(DATA_FILE, JSON.stringify(filtered, null, 2), "utf-8");
      }
    } catch (e) {
      console.error("Sync to JSON fallback error on delete:", e);
    }

    return deleted;
  } catch (error) {
    console.error("PostgreSQL deleteProperty error:", error);
    throw error;
  }
}

export async function getAdminStats(): Promise<AdminStats> {
  try {
    const res = await query<{
      total: string;
      published: string;
      draft: string;
      sold: string;
      rented: string;
    }>(`
      SELECT
        COUNT(*)::text AS total,
        COUNT(*) FILTER (WHERE is_published = true)::text AS published,
        COUNT(*) FILTER (WHERE is_published = false)::text AS draft,
        COUNT(*) FILTER (WHERE property_status = 'Sold')::text AS sold,
        COUNT(*) FILTER (WHERE property_status = 'Rented')::text AS rented
      FROM properties;
    `);

    const row = res.rows[0];
    return {
      total: parseInt(row?.total || "0", 10),
      published: parseInt(row?.published || "0", 10),
      draft: parseInt(row?.draft || "0", 10),
      sold: parseInt(row?.sold || "0", 10),
      rented: parseInt(row?.rented || "0", 10),
    };
  } catch (error) {
    console.error("PostgreSQL getAdminStats error:", error);
    const properties = getJsonFallback();
    return {
      total: properties.length,
      published: properties.filter((p) => p.isPublished).length,
      draft: properties.filter((p) => !p.isPublished).length,
      sold: properties.filter((p) => p.propertyStatus === "Sold").length,
      rented: properties.filter((p) => p.propertyStatus === "Rented").length,
    };
  }
}
