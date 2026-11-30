export type ListingType = "For Sale" | "For Rent";
export type PropertyStatus =
  | "Available"
  | "Sold"
  | "Rented"
  | "Under Construction"
  | "Unavailable"
  | "Under Negotiation";
export type FurnishingStatus = "Furnished" | "Semi-Furnished" | "Unfurnished";
export type PossessionStatus = "Ready to Move" | "Under Construction" | "Immediate";
export type OwnershipType = "Freehold" | "Leasehold" | "Co-operative Society" | "Power of Attorney";

export interface Property {
  id: string;
  propertyId?: string; // e.g. HG-MBD-001
  slug?: string;
  isFeatured?: boolean;

  // Basic Information
  title: string;
  description: string;
  propertyType: string;
  listingType: ListingType;
  propertyStatus: PropertyStatus;
  isPublished: boolean;

  // Location Information
  city: string;
  locality: string;
  fullAddress: string;
  state: string;
  pinCode: string;
  mapUrl?: string;

  // Pricing Information
  price: number;
  isNegotiable: boolean;
  maintenanceCharges?: string;
  bookingAmount?: string;

  // Property Specifications
  bedrooms: string;
  bathrooms: number;
  balconies: number;
  builtUpArea: number; // in Sq. Ft.
  carpetArea?: number; // in Sq. Ft.
  plotArea: string;
  propertyAge: string;
  floorNumber: string;
  totalFloors: string;
  furnishing: FurnishingStatus;
  parking: string;
  facing: string;
  possession: PossessionStatus;
  ownershipType: OwnershipType;

  // Amenities
  amenities: string[];

  // Property Images
  images: string[];
  featuredImage: string;

  // Contact Information
  contactPerson: string;
  contactPhone: string;
  contactEmail: string;

  // Metadata
  isSampleDemo?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AdminStats {
  total: number;
  published: number;
  draft: number;
  sold: number;
  rented: number;
}

export interface PropertyFilters {
  city?: string;
  location?: string;
  propertyType?: string;
  listingType?: string;
  status?: string;
  minPrice?: number;
  maxPrice?: number;
  bhk?: string;
  search?: string;
  sortBy?: "latest" | "price-asc" | "price-desc";
}

export type ContactMethod = "Phone Call" | "WhatsApp" | "Email";

export type EnquiryType =
  | "Buying a Property"
  | "Selling a Property"
  | "Renting a Property"
  | "Commercial Property"
  | "Residential Property"
  | "Property Investment"
  | "General Enquiry";

export type EnquiryStatus =
  | "New"
  | "Contacted"
  | "Follow-up"
  | "In Progress"
  | "Converted"
  | "Closed";

export interface PropertyEnquiry {
  id: string;
  fullName: string;
  mobile: string;
  email: string;
  whatsappNumber?: string;
  city: string;
  contactMethod: ContactMethod;
  enquiryType: EnquiryType;
  propertyId?: string;
  propertyTitle?: string;
  propertyType?: string;
  preferredLocation?: string;
  customLocation?: string;
  budget?: string;
  propertySize?: string;
  bhk?: string;
  expectedSellingPrice?: string;
  propertyArea?: string;
  additionalDescription?: string;
  monthlyRentalBudget?: string;
  subject?: string;
  message: string;
  siteVisitDate?: string;
  preferredContactTime?: "Morning" | "Afternoon" | "Evening" | "Anytime";
  consent: boolean;
  status: EnquiryStatus;
  notes?: string;
  source?: string;
  createdAt: string;
  updatedAt: string;
}

export interface EnquiryStats {
  total: number;
  newCount: number;
  contactedCount: number;
  followUpCount?: number;
  inProgressCount: number;
  convertedCount: number;
  closedCount: number;
}

export interface EnquiryFilters {
  search?: string;
  enquiryType?: string;
  status?: string;
  dateFrom?: string;
  dateTo?: string;
  sortBy?: "latest" | "oldest";
}
