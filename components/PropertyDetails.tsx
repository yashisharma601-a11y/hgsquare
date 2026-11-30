"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Bed,
  Bath,
  Maximize2,
  Armchair,
  Compass,
  Calendar,
  Building,
  Layers,
  Car,
  Key,
  FileCheck,
  CheckCircle2,
  Phone,
  Mail,
  User,
  Share2,
  ExternalLink,
  ShieldAlert,
  ArrowLeft,
  X,
} from "lucide-react";
import { Property } from "@/lib/types";
import { formatPriceINR } from "@/lib/format";

interface PropertyDetailsProps {
  property: Property;
  onClose?: () => void;
  isModal?: boolean;
}

export default function PropertyDetails({
  property,
  onClose,
  isModal = false,
}: PropertyDetailsProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [enquirySuccess, setEnquirySuccess] = useState(false);
  const [enquirySubmitting, setEnquirySubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: `Hi, I am interested in ${property.title} located in ${property.locality}, Meerut. Please provide more details.`,
  });

  const allImages =
    property.images && property.images.length > 0
      ? property.images
      : [property.featuredImage || "/placeholder-house.jpg"];

  const openContactModal = () => {
    window.dispatchEvent(
      new CustomEvent("open-contact-popup", {
        detail: {
          property,
          source: "property_detail",
        },
      })
    );
  };

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnquirySubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.name.trim(),
          mobile: formData.phone.trim(),
          email: formData.email.trim() || `${formData.phone.trim()}@client.hgsquare.com`,
          propertyId: property.id,
          propertyTitle: property.title,
          propertyType: property.propertyType,
          preferredLocation: property.locality,
          city: property.city || "Meerut",
          enquiryType: property.listingType === "For Rent" ? "Renting a Property" : "Buying a Property",
          message: formData.message.trim(),
          consent: true,
          source: "property_detail_quick",
        }),
      });
      if (res.ok) {
        setEnquirySuccess(true);
        setTimeout(() => setEnquirySuccess(false), 6000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setEnquirySubmitting(false);
    }
  };

  return (
    <div className={`relative ${isModal ? "p-4 sm:p-6" : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"}`}>
      {/* Modal Close Button */}
      {isModal && onClose && (
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#141414] border border-[#D9A928]/40 text-gray-300 hover:text-white hover:bg-black transition-colors"
          aria-label="Close details"
        >
          <X className="w-5 h-5 text-[#F5C85B]" />
        </button>
      )}

      {/* Back button for dedicated page */}
      {!isModal && (
        <div className="mb-6">
          <Link
            href="/#properties"
            className="inline-flex items-center gap-2 text-sm text-[#F5C85B] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Properties</span>
          </Link>
        </div>
      )}

      {/* Sample Demo Banner */}
      {property.isSampleDemo && (
        <div className="mb-6 p-4 rounded-xl bg-amber-500/10 border border-[#D9A928]/40 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-[#F5C85B] shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-gray-300">
            <strong className="text-[#F5C85B]">Demonstration Listing:</strong> This is a sample property listing provided for illustrative and presentation purposes in {property.city}. Admin can update, replace, or publish live verified inventory from the Admin Panel.
          </div>
        </div>
      )}

      {/* Header Info */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#D9A928]/20">
        <div>
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            {property.propertyId && (
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#141414] text-[#F5C85B] border border-[#D9A928]/40">
                {property.propertyId}
              </span>
            )}
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                property.listingType === "For Sale"
                  ? "bg-[#D9A928] text-black"
                  : "bg-emerald-500 text-black"
              }`}
            >
              {property.listingType}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#141414] text-[#F5C85B] border border-[#D9A928]/30">
              {property.propertyType}
            </span>
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
                property.propertyStatus === "Available"
                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                  : property.propertyStatus === "Under Construction"
                  ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                  : "bg-red-500/20 text-red-400 border border-red-500/30"
              }`}
            >
              {property.propertyStatus}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">
            {property.title}
          </h1>

          <div className="flex items-center gap-2 text-sm text-[#B8B8B8]">
            <MapPin className="w-4 h-4 text-[#D9A928]" />
            <span>
              {property.fullAddress || `${property.locality}, ${property.city}, ${property.state} - ${property.pinCode}`}
            </span>
            {property.mapUrl && (
              <a
                href={property.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#F5C85B] hover:underline ml-2"
              >
                <span>View on Map</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Pricing Box */}
        <div className="lg:text-right bg-[#0B0B0B] p-4 rounded-xl border border-[#D9A928]/30">
          <span className="text-xs uppercase tracking-wider text-gray-400 block mb-1">
            Expected Price
          </span>
          <div className="text-3xl font-extrabold text-[#F5C85B]">
            {formatPriceINR(property.price)}
          </div>
          <div className="flex items-center lg:justify-end gap-2 text-xs text-gray-400 mt-1">
            {property.isNegotiable ? (
              <span className="text-emerald-400">Price Negotiable</span>
            ) : (
              <span>Fixed Price</span>
            )}
            {property.maintenanceCharges && (
              <span>• Maint: {property.maintenanceCharges}</span>
            )}
          </div>
        </div>
      </div>

      {/* Main Grid: Gallery & Specifications + Contact Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
        {/* Left Column: Gallery & Details (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          {/* Main Gallery Display */}
          <div className="space-y-3">
            <div className="relative h-[320px] sm:h-[450px] w-full rounded-2xl overflow-hidden border border-[#D9A928]/30 bg-black/80">
              <Image
                src={allImages[activeImageIndex] || "/placeholder-house.jpg"}
                alt={property.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
            </div>

            {/* Thumbnail Strip */}
            {allImages.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {allImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 sm:w-24 h-16 sm:h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                      activeImageIndex === idx
                        ? "border-[#F5C85B] scale-105 shadow-md shadow-[#D9A928]/30"
                        : "border-gray-800 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick Specifications Highlights Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-[#0B0B0B] border border-[#D9A928]/25">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#141414] border border-[#D9A928]/30 flex items-center justify-center text-[#F5C85B]">
                <Bed className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-gray-400 block uppercase">Bedrooms</span>
                <span className="text-sm font-bold text-white">{property.bedrooms}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#141414] border border-[#D9A928]/30 flex items-center justify-center text-[#F5C85B]">
                <Bath className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-gray-400 block uppercase">Bathrooms</span>
                <span className="text-sm font-bold text-white">{property.bathrooms} Baths</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#141414] border border-[#D9A928]/30 flex items-center justify-center text-[#F5C85B]">
                <Maximize2 className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-gray-400 block uppercase">Built-up</span>
                <span className="text-sm font-bold text-white">{property.builtUpArea} Sq. Ft.</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#141414] border border-[#D9A928]/30 flex items-center justify-center text-[#F5C85B]">
                <Armchair className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-gray-400 block uppercase">Furnishing</span>
                <span className="text-sm font-bold text-white">{property.furnishing}</span>
              </div>
            </div>
          </div>

          {/* Detailed Property Specifications Table */}
          <div className="p-6 rounded-2xl bg-[#0B0B0B] border border-[#D9A928]/25 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-[#D9A928]/20 pb-3">
              <span className="w-2 h-2 rounded-full bg-[#D9A928]" />
              Property Specifications
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-6 text-sm">
              <div className="flex items-center gap-2.5">
                <Layers className="w-4 h-4 text-[#D9A928]" />
                <div>
                  <span className="text-xs text-gray-400 block">Plot Area</span>
                  <span className="text-white font-medium">{property.plotArea || "N/A"}</span>
                </div>
              </div>

              {property.carpetArea && (
                <div className="flex items-center gap-2.5">
                  <Maximize2 className="w-4 h-4 text-[#D9A928]" />
                  <div>
                    <span className="text-xs text-gray-400 block">Carpet Area</span>
                    <span className="text-white font-medium">{property.carpetArea} Sq. Ft.</span>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2.5">
                <Building className="w-4 h-4 text-[#D9A928]" />
                <div>
                  <span className="text-xs text-gray-400 block">Floor</span>
                  <span className="text-white font-medium">
                    {property.floorNumber} (of {property.totalFloors})
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Compass className="w-4 h-4 text-[#D9A928]" />
                <div>
                  <span className="text-xs text-gray-400 block">Facing</span>
                  <span className="text-white font-medium">{property.facing}</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4 text-[#D9A928]" />
                <div>
                  <span className="text-xs text-gray-400 block">Property Age</span>
                  <span className="text-white font-medium">{property.propertyAge}</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Car className="w-4 h-4 text-[#D9A928]" />
                <div>
                  <span className="text-xs text-gray-400 block">Parking</span>
                  <span className="text-white font-medium">{property.parking}</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Key className="w-4 h-4 text-[#D9A928]" />
                <div>
                  <span className="text-xs text-gray-400 block">Possession</span>
                  <span className="text-white font-medium">{property.possession}</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <FileCheck className="w-4 h-4 text-[#D9A928]" />
                <div>
                  <span className="text-xs text-gray-400 block">Ownership</span>
                  <span className="text-white font-medium">{property.ownershipType}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="p-6 rounded-2xl bg-[#0B0B0B] border border-[#D9A928]/25 space-y-3">
            <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-[#D9A928]/20 pb-3">
              <span className="w-2 h-2 rounded-full bg-[#D9A928]" />
              Property Description
            </h3>
            <p className="text-sm leading-relaxed text-[#B8B8B8] whitespace-pre-line">
              {property.description}
            </p>
          </div>

          {/* Amenities */}
          {property.amenities && property.amenities.length > 0 && (
            <div className="p-6 rounded-2xl bg-[#0B0B0B] border border-[#D9A928]/25 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-[#D9A928]/20 pb-3">
                <span className="w-2 h-2 rounded-full bg-[#D9A928]" />
                Features & Amenities
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {property.amenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-[#141414] border border-gray-800 text-xs sm:text-sm text-gray-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#D9A928] shrink-0" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Contact & Enquiry Form (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Contact Representative Card */}
          <div className="p-6 rounded-2xl bg-[#0B0B0B] border border-[#D9A928]/30 shadow-xl space-y-5">
            <h3 className="text-base font-bold text-white uppercase tracking-wider border-b border-[#D9A928]/20 pb-3 flex items-center gap-2">
              <User className="w-4 h-4 text-[#D9A928]" />
              <span>Contact Representative</span>
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#141414] border border-[#D9A928]/30 flex items-center justify-center text-[#F5C85B] shrink-0">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-gray-400 block">Contact Person</span>
                  <span className="text-white font-semibold">{property.contactPerson}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#141414] border border-[#D9A928]/30 flex items-center justify-center text-[#F5C85B] shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-gray-400 block">Phone</span>
                  <span className="text-white font-medium">{property.contactPhone}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#141414] border border-[#D9A928]/30 flex items-center justify-center text-[#F5C85B] shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs text-gray-400 block">Email</span>
                  <span className="text-white font-medium truncate">{property.contactEmail}</span>
                </div>
              </div>
            </div>

            {/* Quick Enquiry Form */}
            <div className="pt-4 border-t border-[#D9A928]/20">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#F5C85B] mb-3">
                Request Property Inspection / Callback
              </h4>

              {enquirySuccess ? (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 text-xs text-center space-y-1">
                  <CheckCircle2 className="w-6 h-6 mx-auto mb-1 text-emerald-400" />
                  <p className="font-bold">Enquiry Sent Successfully!</p>
                  <p>Our Meerut property advisor will reach out shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} className="space-y-3">
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Your Name *"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D9A928]"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      required
                      placeholder="Phone Number *"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D9A928]"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Email Address (Optional)"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D9A928]"
                    />
                  </div>
                  <div>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3.5 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D9A928]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={enquirySubmitting}
                    className="w-full py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-[#050505] transition-all shadow-md shadow-[#D9A928]/20 hover:shadow-lg hover:shadow-[#D9A928]/40 hover:-translate-y-0.5 cursor-pointer disabled:opacity-60"
                    style={{
                      background:
                        "linear-gradient(135deg, #F5C85B 0%, #D9A928 65%, #BF8C17 100%)",
                    }}
                  >
                    {enquirySubmitting ? "Submitting..." : "Submit Quick Callback"}
                  </button>

                  <div className="relative flex py-1 items-center">
                    <div className="flex-grow border-t border-gray-800"></div>
                    <span className="flex-shrink mx-2 text-[10px] text-gray-500 uppercase">Or</span>
                    <div className="flex-grow border-t border-gray-800"></div>
                  </div>

                  <button
                    type="button"
                    onClick={openContactModal}
                    className="w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#F5C85B] bg-[#141414] border border-[#D9A928]/50 hover:bg-[#D9A928]/15 hover:border-[#F5C85B] transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#D9A928]" />
                    <span>Book Site Visit & Full Enquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
