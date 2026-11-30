"use client";

import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Bed,
  Bath,
  Maximize2,
  Armchair,
  Eye,
  MessageSquare,
  ShieldAlert,
} from "lucide-react";
import { Property } from "@/lib/types";
import { formatPriceINR } from "@/lib/format";

interface PropertyCardProps {
  property: Property;
  onViewDetails?: (property: Property) => void;
  onEnquire?: (property: Property) => void;
}

export default function PropertyCard({
  property,
  onViewDetails,
  onEnquire,
}: PropertyCardProps) {
  const isAvailable = property.propertyStatus === "Available";
  const isSold = property.propertyStatus === "Sold";
  const isRented = property.propertyStatus === "Rented";

  return (
    <div className="group relative bg-[#0B0B0B] border border-[#D9A928]/30 hover:border-[#F5C85B] rounded-2xl overflow-hidden shadow-xl shadow-black/80 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#D9A928]/20 flex flex-col h-full">
      {/* Property Cover Image Container */}
      <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-black/60">
        <Image
          src={property.featuredImage || property.images[0] || "/placeholder-house.jpg"}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Dark Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-black/30 to-black/60 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">
          <div className="flex items-center gap-1.5 flex-wrap">
            {/* For Sale / For Rent Badge */}
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md shadow-md ${
                property.listingType === "For Sale"
                  ? "bg-[#D9A928] text-black"
                  : "bg-emerald-500 text-black"
              }`}
            >
              {property.listingType}
            </span>

            {/* Property Status Badge if Sold or Rented */}
            {!isAvailable && (
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md shadow-md ${
                  isSold
                    ? "bg-red-600 text-white"
                    : isRented
                    ? "bg-purple-600 text-white"
                    : "bg-amber-600 text-white"
                }`}
              >
                {property.propertyStatus}
              </span>
            )}

            {/* Property Type Badge */}
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-black/75 text-gray-200 border border-white/20 backdrop-blur-md">
              {property.propertyType}
            </span>
          </div>

          {/* Sample Demo Indicator if applicable */}
          {property.isSampleDemo && (
            <span
              title="Demonstration data – not a verified real listing"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-500/20 text-[#F5C85B] border border-[#D9A928]/40 backdrop-blur-md"
            >
              <ShieldAlert className="w-3 h-3 text-[#F5C85B]" />
              <span>Sample Demo</span>
            </span>
          )}
        </div>

        {/* Price Tag positioned over bottom-left of image */}
        <div className="absolute bottom-3 left-4 z-10">
          <span className="text-xs uppercase tracking-wider text-gray-300 block mb-0.5 font-medium">
            Price
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-[#F5C85B] drop-shadow-md">
              {formatPriceINR(property.price)}
            </span>
            {property.isNegotiable && (
              <span className="text-[11px] text-[#B8B8B8] font-medium bg-black/60 px-2 py-0.5 rounded border border-white/10">
                Negotiable
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Property Details Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Title */}
          <Link
            href={`/properties/${property.id}`}
            className="focus:outline-none"
          >
            <h3 className="text-lg font-bold text-white group-hover:text-[#F5C85B] transition-colors duration-200 line-clamp-1 leading-snug">
              {property.title}
            </h3>
          </Link>

          {/* Location */}
          <div className="flex items-center gap-1.5 text-xs text-[#B8B8B8] mt-2">
            <MapPin className="w-3.5 h-3.5 text-[#D9A928] shrink-0" />
            <span className="truncate">
              {property.locality}, {property.city}, {property.state}
            </span>
          </div>

          {/* Key Specifications Grid */}
          <div className="grid grid-cols-3 gap-2 py-3.5 my-3 border-y border-[#D9A928]/15 text-xs text-gray-300">
            <div className="flex items-center gap-1.5">
              <Bed className="w-4 h-4 text-[#D9A928]" />
              <span className="font-semibold text-white">{property.bedrooms}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Bath className="w-4 h-4 text-[#D9A928]" />
              <span>
                <strong className="text-white">{property.bathrooms}</strong> Baths
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Maximize2 className="w-3.5 h-3.5 text-[#D9A928]" />
              <span className="truncate">
                <strong className="text-white">{property.builtUpArea}</strong> Sq. Ft.
              </span>
            </div>
          </div>

          {/* Secondary Information & Badges */}
          <div className="flex items-center justify-between text-xs text-[#B8B8B8] pt-1">
            <div className="flex items-center gap-1.5">
              <Armchair className="w-3.5 h-3.5 text-[#D9A928]" />
              <span>{property.furnishing}</span>
            </div>
            <div className="text-[11px] font-medium text-gray-400 bg-black/40 px-2 py-0.5 rounded border border-white/5">
              {property.possession}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          {/* View Details */}
          {onViewDetails ? (
            <button
              type="button"
              onClick={() => onViewDetails(property)}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white border border-[#D9A928]/50 bg-[#121212] hover:bg-[#D9A928]/15 hover:border-[#F5C85B] hover:text-[#F5C85B] transition-all duration-200"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>View Details</span>
            </button>
          ) : (
            <Link
              href={`/properties/${property.id}`}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white border border-[#D9A928]/50 bg-[#121212] hover:bg-[#D9A928]/15 hover:border-[#F5C85B] hover:text-[#F5C85B] transition-all duration-200"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>View Details</span>
            </Link>
          )}

          {/* Contact / Enquire Now Button */}
          <button
            type="button"
            onClick={() => {
              if (onEnquire) {
                onEnquire(property);
              } else {
                window.dispatchEvent(
                  new CustomEvent("open-contact-popup", {
                    detail: {
                      property,
                      source: "property_card",
                    },
                  })
                );
              }
            }}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#050505] transition-all duration-200 shadow-md shadow-[#D9A928]/20 hover:shadow-lg hover:shadow-[#D9A928]/40 hover:-translate-y-0.5 cursor-pointer"
            style={{
              background:
                "linear-gradient(135deg, #F5C85B 0%, #D9A928 65%, #BF8C17 100%)",
            }}
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#050505]" />
            <span>Enquire Now</span>
          </button>
        </div>
      </div>
    </div>
  );
}
