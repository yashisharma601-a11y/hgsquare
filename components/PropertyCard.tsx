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
  ArrowRight,
  ShieldAlert,
  Building,
  Compass,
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
}: PropertyCardProps) {
  const isAvailable = property.propertyStatus === "Available";
  const isUnderConstruction = property.propertyStatus === "Under Construction";
  const isSold = property.propertyStatus === "Sold";
  const isRented = property.propertyStatus === "Rented";
  const isPlot = property.propertyType === "Residential Plot" || property.propertyType.includes("Plot");
  const isCommercial = property.propertyType.includes("Commercial");

  return (
    <div className="group relative bg-[#0B0B0B] border border-[#D9A928]/30 hover:border-[#F5C85B] rounded-2xl overflow-hidden shadow-xl shadow-black/80 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#D9A928]/20 flex flex-col h-full">
      {/* Property Cover Image Container */}
      <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-black/60">
        <Image
          src={property.featuredImage || property.images[0] || "/placeholder-house.jpg"}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />

        {/* Dark Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-black/25 to-black/60 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10 flex-wrap">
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

            {/* Property Status Badge */}
            {isUnderConstruction ? (
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md shadow-md bg-amber-500 text-black">
                Under Construction
              </span>
            ) : isSold ? (
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md shadow-md bg-red-600 text-white">
                Sold
              </span>
            ) : isRented ? (
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md shadow-md bg-purple-600 text-white">
                Rented
              </span>
            ) : !isAvailable ? (
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md shadow-md bg-gray-700 text-white">
                {property.propertyStatus}
              </span>
            ) : null}

            {/* Property Type Badge */}
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-black/75 text-gray-200 border border-white/20 backdrop-blur-md">
              {property.propertyType}
            </span>
          </div>

          {/* Sample Demo Indicator */}
          {property.isSampleDemo && (
            <span
              title="Demonstration listing – manageable via Admin Panel"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-500/20 text-[#F5C85B] border border-[#D9A928]/40 backdrop-blur-md"
            >
              <ShieldAlert className="w-3 h-3 text-[#F5C85B]" />
              <span>Demo</span>
            </span>
          )}
        </div>

        {/* Property ID Badge (Top Right when hover or subtle) */}
        {property.propertyId && (
          <div className="absolute bottom-3 right-4 z-10">
            <span className="text-[10px] font-mono font-semibold text-gray-300 bg-black/70 px-2 py-0.5 rounded border border-white/10 backdrop-blur-sm">
              {property.propertyId}
            </span>
          </div>
        )}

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
            {isPlot ? (
              <>
                <div className="flex items-center gap-1.5 col-span-2">
                  <Maximize2 className="w-3.5 h-3.5 text-[#D9A928]" />
                  <span className="truncate">
                    Plot Area: <strong className="text-white">{property.plotArea || `${property.builtUpArea} Sq. Ft.`}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-[#D9A928]" />
                  <span>{property.facing || "North"}</span>
                </div>
              </>
            ) : isCommercial ? (
              <>
                <div className="flex items-center gap-1.5 col-span-2">
                  <Building className="w-3.5 h-3.5 text-[#D9A928]" />
                  <span className="truncate">
                    Office: <strong className="text-white">{property.builtUpArea} Sq. Ft.</strong>
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Bath className="w-3.5 h-3.5 text-[#D9A928]" />
                  <span>{property.bathrooms ? `${property.bathrooms} Bath` : "Pantry"}</span>
                </div>
              </>
            ) : (
              <>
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
              </>
            )}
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

        {/* Action Button - View Details Only */}
        <div className="pt-2">
          {onViewDetails ? (
            <button
              type="button"
              onClick={() => onViewDetails(property)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white border border-[#D9A928]/50 bg-[#121212] hover:bg-[#D9A928]/15 hover:border-[#F5C85B] hover:text-[#F5C85B] transition-all duration-200 shadow-md shadow-black/40 hover:shadow-lg hover:shadow-[#D9A928]/10 cursor-pointer group/btn"
            >
              <Eye className="w-3.5 h-3.5 text-[#D9A928]" />
              <span>View Details</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D9A928] opacity-60 group-hover/btn:translate-x-1 group-hover/btn:opacity-100 transition-all" />
            </button>
          ) : (
            <Link
              href={`/properties/${property.id}`}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white border border-[#D9A928]/50 bg-[#121212] hover:bg-[#D9A928]/15 hover:border-[#F5C85B] hover:text-[#F5C85B] transition-all duration-200 shadow-md shadow-black/40 hover:shadow-lg hover:shadow-[#D9A928]/10 cursor-pointer group/btn"
            >
              <Eye className="w-3.5 h-3.5 text-[#D9A928]" />
              <span>View Details</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D9A928] opacity-60 group-hover/btn:translate-x-1 group-hover/btn:opacity-100 transition-all" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
