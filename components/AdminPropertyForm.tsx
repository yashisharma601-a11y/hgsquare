"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Save,
  Building2,
  MapPin,
  IndianRupee,
  Layers,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Plus,
  Trash2,
  Star,
  User,
  Image as ImageIcon,
} from "lucide-react";
import {
  Property,
  ListingType,
  PropertyStatus,
  FurnishingStatus,
  PossessionStatus,
  OwnershipType,
} from "@/lib/types";

interface AdminPropertyFormProps {
  initialData?: Property;
  isEditing?: boolean;
}

const ALL_AMENITIES = [
  "Swimming Pool",
  "Gym",
  "Lift",
  "Garden",
  "Security",
  "CCTV",
  "Power Backup",
  "Water Supply",
  "Parking",
  "Clubhouse",
  "Gated Community",
];

const DEFAULT_IMAGE_LIST = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
];

export default function AdminPropertyForm({
  initialData,
  isEditing = false,
}: AdminPropertyFormProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    propertyId: initialData?.propertyId || "",
    title: initialData?.title || "",
    description: initialData?.description || "",
    propertyType: initialData?.propertyType || "Independent House",
    listingType: (initialData?.listingType || "For Sale") as ListingType,
    propertyStatus: (initialData?.propertyStatus || "Available") as PropertyStatus,
    isPublished: initialData?.isPublished !== undefined ? initialData.isPublished : true,

    city: initialData?.city || "Moradabad",
    locality: initialData?.locality || "Shastri Nagar",
    fullAddress: initialData?.fullAddress || "",
    state: initialData?.state || "Uttar Pradesh",
    pinCode: initialData?.pinCode || "250004",
    mapUrl: initialData?.mapUrl || "",

    price: initialData?.price || 8500000,
    isNegotiable: initialData?.isNegotiable !== undefined ? initialData.isNegotiable : true,
    maintenanceCharges: initialData?.maintenanceCharges || "",
    bookingAmount: initialData?.bookingAmount || "",

    bedrooms: initialData?.bedrooms || "3 BHK",
    bathrooms: initialData?.bathrooms || 3,
    balconies: initialData?.balconies || 2,
    builtUpArea: initialData?.builtUpArea || 1800,
    carpetArea: initialData?.carpetArea || 1550,
    plotArea: initialData?.plotArea || "150 Sq. Yards",
    propertyAge: initialData?.propertyAge || "2 Years",
    floorNumber: initialData?.floorNumber || "Ground + 1",
    totalFloors: initialData?.totalFloors || "2 Floors",
    furnishing: (initialData?.furnishing || "Semi-Furnished") as FurnishingStatus,
    parking: initialData?.parking || "Available",
    facing: initialData?.facing || "East",
    possession: (initialData?.possession || "Ready to Move") as PossessionStatus,
    ownershipType: (initialData?.ownershipType || "Freehold") as OwnershipType,

    amenities: initialData?.amenities || [
      "Garden",
      "Security",
      "CCTV",
      "Power Backup",
      "Water Supply",
      "Parking",
      "Gated Community",
    ],

    images: initialData?.images || DEFAULT_IMAGE_LIST,
    featuredImage:
      initialData?.featuredImage ||
      initialData?.images?.[0] ||
      DEFAULT_IMAGE_LIST[0],

    contactPerson: initialData?.contactPerson || "HG Square Realtors",
    contactPhone: initialData?.contactPhone || "+91 [Contact Number]",
    contactEmail: initialData?.contactEmail || "meerut@hgsquarerealtors.com",
  });

  const [newImageUrl, setNewImageUrl] = useState("");

  const toggleAmenity = (amenity: string) => {
    setFormData((prev) => {
      const exists = prev.amenities.includes(amenity);
      return {
        ...prev,
        amenities: exists
          ? prev.amenities.filter((a) => a !== amenity)
          : [...prev.amenities, amenity],
      };
    });
  };

  const addImage = () => {
    if (!newImageUrl.trim()) return;
    setFormData((prev) => {
      const updated = [...prev.images, newImageUrl.trim()];
      return {
        ...prev,
        images: updated,
        featuredImage: prev.featuredImage || newImageUrl.trim(),
      };
    });
    setNewImageUrl("");
  };

  const removeImage = (index: number) => {
    setFormData((prev) => {
      const updated = prev.images.filter((_, i) => i !== index);
      return {
        ...prev,
        images: updated,
        featuredImage:
          prev.featuredImage === prev.images[index]
            ? updated[0] || ""
            : prev.featuredImage,
      };
    });
  };

  const setFeatured = (url: string) => {
    setFormData((prev) => ({ ...prev, featuredImage: url }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const endpoint = isEditing
        ? `/api/properties/${initialData?.id}`
        : "/api/properties";
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess(true);
        setTimeout(() => {
          router.push("/admin/properties");
          router.refresh();
        }, 1200);
      } else {
        setError(data.error || "Failed to save property listing");
      }
    } catch (err) {
      setError("An unexpected network error occurred.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 pb-16">
      {/* Top Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#D9A928]/20">
        <div>
          <Link
            href="/admin/properties"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5C85B] hover:text-white mb-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Property Inventory</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            {isEditing ? "Edit Property Listing" : "Add New Property"}
          </h1>
          <p className="text-xs text-[#B8B8B8] mt-1">
            Fill in the detailed property information for listing on the public platform.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/properties"
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-gray-300 bg-[#141414] border border-gray-800 hover:bg-gray-800"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#050505] shadow-lg shadow-[#D9A928]/25 hover:shadow-xl transition-all disabled:opacity-50"
            style={{
              background:
                "linear-gradient(135deg, #F5C85B 0%, #D9A928 65%, #BF8C17 100%)",
            }}
          >
            <Save className="w-4 h-4" />
            <span>{submitting ? "Saving..." : isEditing ? "Save Changes" : "Publish Property"}</span>
          </button>
        </div>
      </div>

      {/* Notifications */}
      {error && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-400 flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-400 flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>
            Property listing successfully {isEditing ? "updated" : "created"}! Redirecting to table...
          </span>
        </div>
      )}

      {/* Section 1: Basic Information */}
      <div className="bg-[#0B0B0B] border border-[#D9A928]/30 rounded-2xl p-6 shadow-xl space-y-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2 border-b border-[#D9A928]/20 pb-3">
          <Building2 className="w-4 h-4 text-[#D9A928]" />
          <span>1. Basic Information</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Property Title *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. Premium 3 BHK Luxury Residential House"
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Property Description
            </label>
            <textarea
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Detailed description of architectural features, spaces, connectivity..."
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Property ID / Reference (Auto-generated if empty)
            </label>
            <input
              type="text"
              value={formData.propertyId}
              onChange={(e) => setFormData({ ...formData, propertyId: e.target.value })}
              placeholder="e.g. HG-MBD-001 (or leave blank to auto-generate)"
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Property Type *
            </label>
            <select
              value={formData.propertyType}
              onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            >
              <option value="Independent House">Independent House</option>
              <option value="Apartment">Apartment</option>
              <option value="Residential Plot">Residential Plot</option>
              <option value="Commercial Office">Commercial Office</option>
              <option value="Luxury Villa">Luxury Villa</option>
              <option value="Penthouse">Penthouse</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Listing Type *
            </label>
            <select
              value={formData.listingType}
              onChange={(e) =>
                setFormData({ ...formData, listingType: e.target.value as ListingType })
              }
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            >
              <option value="For Sale">For Sale</option>
              <option value="For Rent">For Rent</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Property Status
            </label>
            <select
              value={formData.propertyStatus}
              onChange={(e) =>
                setFormData({ ...formData, propertyStatus: e.target.value as PropertyStatus })
              }
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            >
              <option value="Available">Available</option>
              <option value="Sold">Sold</option>
              <option value="Rented">Rented</option>
              <option value="Under Construction">Under Construction</option>
              <option value="Unavailable">Unavailable</option>
              <option value="Under Negotiation">Under Negotiation</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Public Visibility
            </label>
            <select
              value={formData.isPublished ? "published" : "draft"}
              onChange={(e) =>
                setFormData({ ...formData, isPublished: e.target.value === "published" })
              }
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            >
              <option value="published">Published (Visible on Website)</option>
              <option value="draft">Draft (Hidden from Public)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Section 2: Location Information */}
      <div className="bg-[#0B0B0B] border border-[#D9A928]/30 rounded-2xl p-6 shadow-xl space-y-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2 border-b border-[#D9A928]/20 pb-3">
          <MapPin className="w-4 h-4 text-[#D9A928]" />
          <span>2. Location Information (Prime Locations)</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              City *
            </label>
            <input
              type="text"
              required
              list="prime-cities"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              placeholder="e.g. Moradabad, Noida, Hapur, Rampur..."
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
            <datalist id="prime-cities">
              <option value="Moradabad" />
              <option value="Noida" />
              <option value="Hapur" />
              <option value="Rampur" />
              <option value="Delhi" />
              <option value="Ghaziabad" />
              <option value="Meerut" />
            </datalist>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Locality *
            </label>
            <input
              type="text"
              required
              value={formData.locality}
              onChange={(e) => setFormData({ ...formData, locality: e.target.value })}
              placeholder="e.g. Shastri Nagar"
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              PIN Code
            </label>
            <input
              type="text"
              value={formData.pinCode}
              onChange={(e) => setFormData({ ...formData, pinCode: e.target.value })}
              placeholder="250004"
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Full Address
            </label>
            <input
              type="text"
              value={formData.fullAddress}
              onChange={(e) => setFormData({ ...formData, fullAddress: e.target.value })}
              placeholder="Plot No., Block / Street, Sector, Landmark..."
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              State
            </label>
            <input
              type="text"
              value={formData.state}
              onChange={(e) => setFormData({ ...formData, state: e.target.value })}
              placeholder="Uttar Pradesh"
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>

          <div className="md:col-span-3">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Google Maps Location URL (Optional)
            </label>
            <input
              type="url"
              value={formData.mapUrl}
              onChange={(e) => setFormData({ ...formData, mapUrl: e.target.value })}
              placeholder="https://maps.google.com/?q=..."
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>
        </div>
      </div>

      {/* Section 3: Pricing Information */}
      <div className="bg-[#0B0B0B] border border-[#D9A928]/30 rounded-2xl p-6 shadow-xl space-y-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2 border-b border-[#D9A928]/20 pb-3">
          <IndianRupee className="w-4 h-4 text-[#D9A928]" />
          <span>3. Pricing Information</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Property Price (in ₹) *
            </label>
            <input
              type="number"
              required
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
              placeholder="8500000"
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Price Negotiable
            </label>
            <select
              value={formData.isNegotiable ? "yes" : "no"}
              onChange={(e) =>
                setFormData({ ...formData, isNegotiable: e.target.value === "yes" })
              }
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            >
              <option value="yes">Yes (Negotiable)</option>
              <option value="no">No (Fixed)</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Maintenance Charges
            </label>
            <input
              type="text"
              value={formData.maintenanceCharges}
              onChange={(e) =>
                setFormData({ ...formData, maintenanceCharges: e.target.value })
              }
              placeholder="e.g. ₹1,500 / month"
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Booking Amount (Optional)
            </label>
            <input
              type="text"
              value={formData.bookingAmount}
              onChange={(e) => setFormData({ ...formData, bookingAmount: e.target.value })}
              placeholder="e.g. ₹5,00,000"
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>
        </div>
      </div>

      {/* Section 4: Specifications */}
      <div className="bg-[#0B0B0B] border border-[#D9A928]/30 rounded-2xl p-6 shadow-xl space-y-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2 border-b border-[#D9A928]/20 pb-3">
          <Layers className="w-4 h-4 text-[#D9A928]" />
          <span>4. Property Specifications</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Bedrooms / BHK
            </label>
            <input
              type="text"
              value={formData.bedrooms}
              onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
              placeholder="e.g. 3 BHK"
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Bathrooms
            </label>
            <input
              type="number"
              value={formData.bathrooms}
              onChange={(e) => setFormData({ ...formData, bathrooms: Number(e.target.value) })}
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Balconies
            </label>
            <input
              type="number"
              value={formData.balconies}
              onChange={(e) => setFormData({ ...formData, balconies: Number(e.target.value) })}
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Built-up Area (Sq. Ft.) *
            </label>
            <input
              type="number"
              required
              value={formData.builtUpArea}
              onChange={(e) => setFormData({ ...formData, builtUpArea: Number(e.target.value) })}
              placeholder="1800"
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Carpet Area (Sq. Ft.)
            </label>
            <input
              type="number"
              value={formData.carpetArea}
              onChange={(e) => setFormData({ ...formData, carpetArea: Number(e.target.value) })}
              placeholder="1550"
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Plot Area
            </label>
            <input
              type="text"
              value={formData.plotArea}
              onChange={(e) => setFormData({ ...formData, plotArea: e.target.value })}
              placeholder="150 Sq. Yards"
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Property Age
            </label>
            <input
              type="text"
              value={formData.propertyAge}
              onChange={(e) => setFormData({ ...formData, propertyAge: e.target.value })}
              placeholder="e.g. 2 Years"
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Floor Number
            </label>
            <input
              type="text"
              value={formData.floorNumber}
              onChange={(e) => setFormData({ ...formData, floorNumber: e.target.value })}
              placeholder="Ground + 1"
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Furnishing Status
            </label>
            <select
              value={formData.furnishing}
              onChange={(e) =>
                setFormData({ ...formData, furnishing: e.target.value as FurnishingStatus })
              }
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            >
              <option value="Semi-Furnished">Semi-Furnished</option>
              <option value="Furnished">Fully Furnished</option>
              <option value="Unfurnished">Unfurnished</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Parking
            </label>
            <input
              type="text"
              value={formData.parking}
              onChange={(e) => setFormData({ ...formData, parking: e.target.value })}
              placeholder="Available / Covered"
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Facing
            </label>
            <input
              type="text"
              value={formData.facing}
              onChange={(e) => setFormData({ ...formData, facing: e.target.value })}
              placeholder="East"
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Possession
            </label>
            <select
              value={formData.possession}
              onChange={(e) =>
                setFormData({ ...formData, possession: e.target.value as PossessionStatus })
              }
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            >
              <option value="Ready to Move">Ready to Move</option>
              <option value="Immediate">Immediate</option>
              <option value="Under Construction">Under Construction</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Ownership Type
            </label>
            <select
              value={formData.ownershipType}
              onChange={(e) =>
                setFormData({ ...formData, ownershipType: e.target.value as OwnershipType })
              }
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            >
              <option value="Freehold">Freehold</option>
              <option value="Leasehold">Leasehold</option>
              <option value="Co-operative Society">Co-operative Society</option>
              <option value="Power of Attorney">Power of Attorney</option>
            </select>
          </div>
        </div>
      </div>

      {/* Section 5: Amenities */}
      <div className="bg-[#0B0B0B] border border-[#D9A928]/30 rounded-2xl p-6 shadow-xl space-y-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2 border-b border-[#D9A928]/20 pb-3">
          <Sparkles className="w-4 h-4 text-[#D9A928]" />
          <span>5. Features & Amenities</span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {ALL_AMENITIES.map((amenity) => {
            const isChecked = formData.amenities.includes(amenity);
            return (
              <button
                key={amenity}
                type="button"
                onClick={() => toggleAmenity(amenity)}
                className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-medium text-left transition-all ${
                  isChecked
                    ? "bg-[#D9A928]/15 border-[#F5C85B] text-white"
                    : "bg-[#141414] border-gray-800 text-gray-400 hover:text-white"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded flex items-center justify-center border text-[10px] ${
                    isChecked
                      ? "bg-[#D9A928] border-[#D9A928] text-black font-bold"
                      : "border-gray-600 bg-transparent"
                  }`}
                >
                  {isChecked && "✓"}
                </div>
                <span>{amenity}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Section 6: Property Images */}
      <div className="bg-[#0B0B0B] border border-[#D9A928]/30 rounded-2xl p-6 shadow-xl space-y-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2 border-b border-[#D9A928]/20 pb-3">
          <ImageIcon className="w-4 h-4 text-[#D9A928]" />
          <span>6. Property Images & Cover Selection</span>
        </h2>

        {/* Add Image by URL */}
        <div className="flex gap-2">
          <input
            type="url"
            value={newImageUrl}
            onChange={(e) => setNewImageUrl(e.target.value)}
            placeholder="Paste image URL (e.g. Unsplash or hosted photo link)..."
            className="flex-1 bg-[#141414] border border-gray-800 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-[#D9A928]"
          />
          <button
            type="button"
            onClick={addImage}
            className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-black gold-gradient-bg shrink-0 flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Photo</span>
          </button>
        </div>

        {/* Image Grid Preview & Featured Cover Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
          {formData.images.map((imgUrl, idx) => {
            const isFeatured = formData.featuredImage === imgUrl;
            return (
              <div
                key={idx}
                className={`relative group h-36 rounded-xl overflow-hidden border-2 bg-black/60 transition-all ${
                  isFeatured ? "border-[#F5C85B] shadow-lg shadow-[#D9A928]/30" : "border-gray-800"
                }`}
              >
                <Image
                  src={imgUrl}
                  alt={`Preview ${idx + 1}`}
                  fill
                  className="object-cover"
                  sizes="200px"
                />

                {/* Cover Badge */}
                {isFeatured && (
                  <div className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#D9A928] text-black flex items-center gap-1">
                    <Star className="w-3 h-3 fill-current" />
                    <span>Featured Cover</span>
                  </div>
                )}

                {/* Hover Action Overlay */}
                <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-2 z-20">
                  {!isFeatured && (
                    <button
                      type="button"
                      onClick={() => setFeatured(imgUrl)}
                      className="px-2.5 py-1 rounded bg-[#D9A928] text-black text-[11px] font-bold"
                    >
                      Make Cover
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="p-1.5 rounded-full bg-red-600/80 text-white hover:bg-red-600"
                    title="Remove Image"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section 7: Contact Information */}
      <div className="bg-[#0B0B0B] border border-[#D9A928]/30 rounded-2xl p-6 shadow-xl space-y-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2 border-b border-[#D9A928]/20 pb-3">
          <User className="w-4 h-4 text-[#D9A928]" />
          <span>7. Contact Information</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Contact Person
            </label>
            <input
              type="text"
              value={formData.contactPerson}
              onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Phone Number
            </label>
            <input
              type="text"
              value={formData.contactPhone}
              onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={formData.contactEmail}
              onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
              className="w-full bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>
        </div>
      </div>

      {/* Submit Button Bar */}
      <div className="flex items-center justify-end gap-4 pt-4">
        <Link
          href="/admin/properties"
          className="px-6 py-3 rounded-xl text-xs font-semibold uppercase text-gray-300 bg-[#141414] border border-gray-800 hover:bg-gray-800"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#050505] shadow-xl shadow-[#D9A928]/25 hover:shadow-2xl transition-all disabled:opacity-50"
          style={{
            background:
              "linear-gradient(135deg, #F5C85B 0%, #D9A928 65%, #BF8C17 100%)",
          }}
        >
          <Save className="w-4 h-4" />
          <span>{submitting ? "Saving Listing..." : isEditing ? "Save & Update Listing" : "Publish Property"}</span>
        </button>
      </div>
    </form>
  );
}
