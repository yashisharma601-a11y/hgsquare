import fs from "fs";
import path from "path";
import { Property, AdminStats, PropertyFilters } from "./types";

const DATA_FILE = path.join(process.cwd(), "data", "properties.json");

export const sampleMeerutProperty: Property = {
  id: "prop-meerut-001",
  title: "Premium 3 BHK Luxury Residential House",
  description:
    "An exquisitely designed 3 BHK independent residential duplex house situated in the prime, prestigious locality of Shastri Nagar, Meerut. Featuring grand high ceilings, expansive balconies, modern modular kitchen, luxury bath fittings, private garden entrance, and covered parking. Designed for elevated family living with serene surroundings and seamless connectivity.",
  propertyType: "Residential House",
  listingType: "For Sale",
  propertyStatus: "Available",
  isPublished: true,

  city: "Meerut",
  locality: "Shastri Nagar",
  fullAddress: "Plot No. 42, Block B, Shastri Nagar, Meerut, Uttar Pradesh",
  state: "Uttar Pradesh",
  pinCode: "250004",
  mapUrl: "https://maps.google.com/?q=Shastri+Nagar+Meerut",

  price: 8500000,
  isNegotiable: true,
  maintenanceCharges: "₹1,500 / month",
  bookingAmount: "₹5,00,000",

  bedrooms: "3 BHK",
  bathrooms: 3,
  balconies: 2,
  builtUpArea: 1800,
  carpetArea: 1550,
  plotArea: "150 Sq. Yards",
  propertyAge: "2 Years",
  floorNumber: "Ground + 1",
  totalFloors: "2 Floors",
  furnishing: "Semi-Furnished",
  parking: "Available",
  facing: "East",
  possession: "Ready to Move",
  ownershipType: "Freehold",

  amenities: [
    "Garden",
    "Security",
    "CCTV",
    "Power Backup",
    "Water Supply",
    "Parking",
    "Gated Community",
  ],

  images: [
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
  ],
  featuredImage:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",

  contactPerson: "HG Square Meerut Desk",
  contactPhone: "+91 [Contact Number]",
  contactEmail: "meerut@hgsquarerealtors.com",

  isSampleDemo: true,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

function ensureDataFile(): Property[] {
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    if (!fs.existsSync(DATA_FILE)) {
      const initialData: Property[] = [sampleMeerutProperty];
      fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2), "utf-8");
      return initialData;
    }

    const content = fs.readFileSync(DATA_FILE, "utf-8");
    if (!content.trim()) {
      const initialData: Property[] = [sampleMeerutProperty];
      fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2), "utf-8");
      return initialData;
    }

    return JSON.parse(content) as Property[];
  } catch (error) {
    console.error("Error accessing property data store:", error);
    return [sampleMeerutProperty];
  }
}

function saveDataFile(properties: Property[]): boolean {
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(properties, null, 2), "utf-8");
    return true;
  } catch (error) {
    console.error("Error saving property data store:", error);
    return false;
  }
}

export async function getAllProperties(options?: {
  onlyPublished?: boolean;
  filters?: PropertyFilters;
}): Promise<Property[]> {
  const properties = ensureDataFile();
  let result = [...properties];

  if (options?.onlyPublished) {
    result = result.filter((p) => p.isPublished);
  }

  const { filters } = options || {};
  if (filters) {
    if (filters.city && filters.city !== "all") {
      result = result.filter(
        (p) => p.city.toLowerCase() === filters.city!.toLowerCase()
      );
    }
    if (filters.propertyType && filters.propertyType !== "all") {
      result = result.filter((p) =>
        p.propertyType.toLowerCase().includes(filters.propertyType!.toLowerCase())
      );
    }
    if (filters.listingType && filters.listingType !== "all") {
      result = result.filter((p) => p.listingType === filters.listingType);
    }
    if (filters.status && filters.status !== "all") {
      result = result.filter((p) => p.propertyStatus === filters.status);
    }
    if (filters.minPrice !== undefined) {
      result = result.filter((p) => p.price >= filters.minPrice!);
    }
    if (filters.maxPrice !== undefined) {
      result = result.filter((p) => p.price <= filters.maxPrice!);
    }
    if (filters.search) {
      const s = filters.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(s) ||
          p.locality.toLowerCase().includes(s) ||
          p.city.toLowerCase().includes(s) ||
          p.propertyType.toLowerCase().includes(s)
      );
    }

    if (filters.sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (filters.sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else {
      // Default: latest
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

export async function getPropertyById(id: string): Promise<Property | null> {
  const properties = ensureDataFile();
  const property = properties.find((p) => p.id === id);
  return property || null;
}

export async function createProperty(
  data: Omit<Property, "id" | "createdAt" | "updatedAt">
): Promise<Property> {
  const properties = ensureDataFile();
  const newProperty: Property = {
    ...data,
    id: `prop-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  properties.unshift(newProperty);
  saveDataFile(properties);
  return newProperty;
}

export async function updateProperty(
  id: string,
  data: Partial<Property>
): Promise<Property | null> {
  const properties = ensureDataFile();
  const index = properties.findIndex((p) => p.id === id);
  if (index === -1) return null;

  const updatedProperty: Property = {
    ...properties[index],
    ...data,
    id, // protect id
    updatedAt: new Date().toISOString(),
  };

  properties[index] = updatedProperty;
  saveDataFile(properties);
  return updatedProperty;
}

export async function deleteProperty(id: string): Promise<boolean> {
  const properties = ensureDataFile();
  const initialLength = properties.length;
  const filtered = properties.filter((p) => p.id !== id);
  if (filtered.length === initialLength) return false;

  saveDataFile(filtered);
  return true;
}

export async function getAdminStats(): Promise<AdminStats> {
  const properties = ensureDataFile();
  return {
    total: properties.length,
    published: properties.filter((p) => p.isPublished).length,
    draft: properties.filter((p) => !p.isPublished).length,
    sold: properties.filter((p) => p.propertyStatus === "Sold").length,
    rented: properties.filter((p) => p.propertyStatus === "Rented").length,
  };
}

export { formatPriceINR } from "./format";
