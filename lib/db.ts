import { Pool, QueryResult, QueryResultRow } from "pg";
import fs from "fs";
import path from "path";
import { Property } from "./types";

const connectionString =
  process.env.DATABASE_URL ||
  "postgresql://postgres:75759412@localhost:5432/hgsquare";

// Single shared pool instance
let pool: Pool;

declare global {
  // eslint-disable-next-line no-var
  var __pgPool: Pool | undefined;
}

if (process.env.NODE_ENV === "production") {
  pool = new Pool({
    connectionString,
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000,
  });
} else {
  if (!global.__pgPool) {
    global.__pgPool = new Pool({
      connectionString,
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 5000,
    });
  }
  pool = global.__pgPool;
}

export { pool };

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[]
): Promise<QueryResult<T>> {
  await initDatabase();
  return pool.query<T>(text, params);
}

let isInitialized = false;
let initPromise: Promise<void> | null = null;

export async function initDatabase(): Promise<void> {
  if (isInitialized) return;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    try {
      // 1. Create Properties Table
      await pool.query(`
        CREATE TABLE IF NOT EXISTS properties (
          id VARCHAR(255) PRIMARY KEY,
          property_id VARCHAR(100),
          slug VARCHAR(255) UNIQUE,
          title VARCHAR(255) NOT NULL,
          description TEXT,
          property_type VARCHAR(100) NOT NULL,
          listing_type VARCHAR(50) NOT NULL,
          property_status VARCHAR(50) NOT NULL DEFAULT 'Available',
          is_published BOOLEAN DEFAULT true,
          is_featured BOOLEAN DEFAULT false,
          city VARCHAR(100) NOT NULL,
          locality VARCHAR(150) NOT NULL,
          full_address TEXT NOT NULL,
          state VARCHAR(100) NOT NULL,
          pin_code VARCHAR(20) NOT NULL,
          map_url TEXT,
          price NUMERIC(15, 2) NOT NULL,
          is_negotiable BOOLEAN DEFAULT true,
          maintenance_charges VARCHAR(100),
          booking_amount VARCHAR(100),
          bedrooms VARCHAR(100),
          bathrooms INTEGER DEFAULT 1,
          balconies INTEGER DEFAULT 0,
          built_up_area INTEGER NOT NULL,
          carpet_area INTEGER,
          plot_area VARCHAR(100),
          property_age VARCHAR(100),
          floor_number VARCHAR(100),
          total_floors VARCHAR(100),
          furnishing VARCHAR(50),
          parking VARCHAR(100),
          facing VARCHAR(50),
          possession VARCHAR(100),
          ownership_type VARCHAR(100),
          amenities JSONB DEFAULT '[]'::jsonb,
          images JSONB DEFAULT '[]'::jsonb,
          featured_image TEXT,
          contact_person VARCHAR(150),
          contact_phone VARCHAR(50),
          contact_email VARCHAR(100),
          is_sample_demo BOOLEAN DEFAULT false,
          created_at TIMESTAMPTZ DEFAULT NOW(),
          updated_at TIMESTAMPTZ DEFAULT NOW()
        );
      `);

      // 2. Create Enquiries Table
      await pool.query(`
        CREATE TABLE IF NOT EXISTS enquiries (
          id VARCHAR(255) PRIMARY KEY,
          full_name VARCHAR(150) NOT NULL,
          mobile VARCHAR(50) NOT NULL,
          email VARCHAR(150),
          whatsapp_number VARCHAR(50),
          city VARCHAR(100),
          contact_method VARCHAR(50) DEFAULT 'Phone Call',
          enquiry_type VARCHAR(100) NOT NULL,
          property_id VARCHAR(255),
          property_title VARCHAR(255),
          property_type VARCHAR(100),
          preferred_location VARCHAR(150),
          custom_location VARCHAR(150),
          budget VARCHAR(100),
          property_size VARCHAR(100),
          bhk VARCHAR(50),
          expected_selling_price VARCHAR(100),
          property_area VARCHAR(100),
          additional_description TEXT,
          monthly_rental_budget VARCHAR(100),
          subject VARCHAR(255),
          message TEXT,
          site_visit_date VARCHAR(50),
          preferred_contact_time VARCHAR(50) DEFAULT 'Anytime',
          consent BOOLEAN DEFAULT true,
          status VARCHAR(50) DEFAULT 'New',
          notes TEXT,
          source VARCHAR(100),
          created_at TIMESTAMPTZ DEFAULT NOW(),
          updated_at TIMESTAMPTZ DEFAULT NOW()
        );
      `);

      // 3. Seed initial 7 sample properties if table is empty
      const countRes = await pool.query<{ count: string }>(
        "SELECT COUNT(*) AS count FROM properties;"
      );
      const count = parseInt(countRes.rows[0]?.count || "0", 10);

      if (count === 0) {
        // Read existing sample properties from data/properties.json if available
        let initialProperties: Property[] = [];
        try {
          const jsonPath = path.join(process.cwd(), "data", "properties.json");
          if (fs.existsSync(jsonPath)) {
            const raw = fs.readFileSync(jsonPath, "utf-8");
            initialProperties = JSON.parse(raw);
          }
        } catch (e) {
          console.error("Could not read initial properties from JSON:", e);
        }

        for (const prop of initialProperties) {
          await pool.query(
            `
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
            ) ON CONFLICT (id) DO NOTHING;
            `,
            [
              prop.id,
              prop.propertyId || null,
              prop.slug || null,
              prop.title,
              prop.description,
              prop.propertyType,
              prop.listingType,
              prop.propertyStatus || "Available",
              prop.isPublished ?? true,
              prop.isFeatured ?? false,
              prop.city,
              prop.locality,
              prop.fullAddress,
              prop.state,
              prop.pinCode,
              prop.mapUrl || null,
              prop.price,
              prop.isNegotiable ?? true,
              prop.maintenanceCharges || null,
              prop.bookingAmount || null,
              prop.bedrooms,
              prop.bathrooms || 1,
              prop.balconies || 0,
              prop.builtUpArea,
              prop.carpetArea || null,
              prop.plotArea || "N/A",
              prop.propertyAge || "New",
              prop.floorNumber || "Ground Floor",
              prop.totalFloors || "1 Floor",
              prop.furnishing || "Unfurnished",
              prop.parking || "Available",
              prop.facing || "North",
              prop.possession || "Ready to Move",
              prop.ownershipType || "Freehold",
              JSON.stringify(prop.amenities || []),
              JSON.stringify(prop.images || []),
              prop.featuredImage || prop.images?.[0] || "",
              prop.contactPerson || "HG Square Realtors",
              prop.contactPhone || "+91 98765 43210",
              prop.contactEmail || "info@hgsquarerealtors.com",
              prop.isSampleDemo ?? true,
              prop.createdAt || new Date().toISOString(),
              prop.updatedAt || new Date().toISOString(),
            ]
          );
        }
      }

      isInitialized = true;
    } catch (err) {
      console.error("Failed to initialize database tables:", err);
      throw err;
    } finally {
      initPromise = null;
    }
  })();

  return initPromise;
}
