"use client";

import { useState } from "react";
import {
  Search,
  MapPin,
  Building2,
  Tag,
  ChevronDown,
  X,
  Sparkles,
  AlertCircle,
  RefreshCw,
  Home,
  CheckCircle2,
} from "lucide-react";
import { Property } from "@/lib/types";
import PropertyCard from "./PropertyCard";
import PropertyDetails from "./PropertyDetails";

const LOCATION_SUGGESTIONS = [
  "Civil Lines, Moradabad",
  "Sector 150, Noida",
  "Hapur Bypass Road, Hapur",
  "Civil Lines, Rampur",
  "Dwarka, Delhi",
  "Raj Nagar Extension, Ghaziabad",
  "Sector 62, Noida",
  "Shastri Nagar, Meerut",
];

export default function PropertySearch() {
  const [transactionType, setTransactionType] = useState<"buy" | "sell">("buy");
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("all");
  const [validationError, setValidationError] = useState("");

  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [searchedLocation, setSearchedLocation] = useState("");
  const [searchResults, setSearchResults] = useState<Property[]>([]);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (!location.trim()) {
      setValidationError("Please enter a city, locality, or area to search properties.");
      return;
    }

    setValidationError("");
    setLoading(true);

    try {
      const params = new URLSearchParams();
      params.append("onlyPublished", "true");
      params.append("location", location.trim());

      if (propertyType !== "all") {
        params.append("propertyType", propertyType);
      }

      if (transactionType === "buy") {
        params.append("listingType", "For Sale");
      }

      const res = await fetch(`/api/properties?${params.toString()}`);
      const data = await res.json();

      setSearchResults(data.properties || []);
      setSearchedLocation(location.trim());
      setHasSearched(true);

      // Scroll smoothly to search results if found
      setTimeout(() => {
        const el = document.getElementById("search-results-section");
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    } catch (err) {
      console.error("Error executing property search:", err);
      setSearchResults([]);
      setHasSearched(true);
    } finally {
      setLoading(false);
    }
  };

  const handleClearSearch = () => {
    setLocation("");
    setPropertyType("all");
    setHasSearched(false);
    setSearchResults([]);
    setValidationError("");
  };

  const handleOpenSellerPopup = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("open-contact-popup", {
          detail: {
            enquiryType: "Selling a Property",
            source: "hero_sell_tab",
          },
        })
      );
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Transaction Type Tabs */}
      <div className="flex items-center gap-2 mb-3">
        <button
          type="button"
          onClick={() => {
            setTransactionType("buy");
            setValidationError("");
          }}
          className={`px-6 py-2.5 rounded-t-xl font-semibold text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 cursor-pointer ${
            transactionType === "buy"
              ? "bg-[#0B0B0B] text-[#F5C85B] border-t-2 border-[#D9A928] shadow-md shadow-black/40"
              : "bg-black/60 text-gray-400 hover:text-white hover:bg-black/80"
          }`}
        >
          Buy Property
        </button>
        <button
          type="button"
          onClick={() => {
            setTransactionType("sell");
            setValidationError("");
          }}
          className={`px-6 py-2.5 rounded-t-xl font-semibold text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 cursor-pointer ${
            transactionType === "sell"
              ? "bg-[#0B0B0B] text-[#F5C85B] border-t-2 border-[#D9A928] shadow-md shadow-black/40"
              : "bg-black/60 text-gray-400 hover:text-white hover:bg-black/80"
          }`}
        >
          Sell Property
        </button>
      </div>

      {/* Main Search Bar Card */}
      {transactionType === "buy" ? (
        <form
          onSubmit={handleSearch}
          className="bg-[#0B0B0B]/90 backdrop-blur-xl border border-[#D9A928]/30 rounded-2xl p-4 sm:p-5 shadow-2xl shadow-black/80 hover:border-[#D9A928]/50 transition-all duration-300"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Field 1: Location with Autocomplete */}
            <div className="md:col-span-4 relative group">
              <label className="block text-xs font-semibold text-[#B8B8B8] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#D9A928]" />
                <span>Location</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  list="hg-location-suggestions"
                  value={location}
                  onChange={(e) => {
                    setLocation(e.target.value);
                    if (validationError) setValidationError("");
                  }}
                  placeholder="Enter city, locality or area..."
                  className={`w-full bg-[#141414] border ${
                    validationError
                      ? "border-red-500"
                      : "border-gray-800 focus:border-[#D9A928]"
                  } rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D9A928] transition-all`}
                />
                <datalist id="hg-location-suggestions">
                  {LOCATION_SUGGESTIONS.map((item) => (
                    <option key={item} value={item} />
                  ))}
                </datalist>
                {location && (
                  <button
                    type="button"
                    onClick={() => setLocation("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white p-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Field 2: Property Type */}
            <div className="md:col-span-3 relative group">
              <label className="block text-xs font-semibold text-[#B8B8B8] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-[#D9A928]" />
                <span>Property Type</span>
              </label>
              <div className="relative">
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full appearance-none bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#D9A928] transition-all cursor-pointer"
                >
                  <option value="all" className="bg-[#141414] text-white">All Properties</option>
                  <option value="Apartment" className="bg-[#141414] text-white">Apartment / Flat</option>
                  <option value="Independent House" className="bg-[#141414] text-white">Independent House</option>
                  <option value="Villa" className="bg-[#141414] text-white">Luxury Villa</option>
                  <option value="Plot" className="bg-[#141414] text-white">Residential Plot</option>
                  <option value="Commercial" className="bg-[#141414] text-white">Commercial Office / Space</option>
                </select>
                <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Field 3: Intent */}
            <div className="md:col-span-2 relative group">
              <label className="block text-xs font-semibold text-[#B8B8B8] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-[#D9A928]" />
                <span>Intent</span>
              </label>
              <div className="relative">
                <select
                  value="Buy"
                  disabled
                  className="w-full appearance-none bg-[#141414] border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none cursor-default"
                >
                  <option value="Buy" className="bg-[#141414] text-white">Buy</option>
                </select>
                <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Golden "Search Property" CTA Button */}
            <div className="md:col-span-3 pt-1 md:pt-5">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider text-[#050505] shadow-lg shadow-[#D9A928]/25 hover:shadow-xl hover:shadow-[#D9A928]/45 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer disabled:opacity-60"
                style={{
                  background: "linear-gradient(135deg, #F5C85B 0%, #D9A928 65%, #BF8C17 100%)",
                }}
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-[#050505]" />
                    <span>Searching...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4 text-[#050505] stroke-[2.5]" />
                    <span>Search Property</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Validation Error Message */}
          {validationError && (
            <div className="mt-3 p-2.5 rounded-xl bg-red-950/40 border border-red-500/50 flex items-center gap-2 text-xs text-red-300">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}
        </form>
      ) : (
        /* Sell Property Card & Action */
        <div className="bg-[#0B0B0B]/90 backdrop-blur-xl border border-[#D9A928]/30 rounded-2xl p-6 shadow-2xl shadow-black/80 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#141414] border border-[#D9A928]/30 text-xs font-semibold text-[#F5C85B]">
              <Sparkles className="w-3.5 h-3.5 text-[#D9A928]" />
              <span>Verified Seller Network</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white">
              Looking to Sell Your Property with HG Square Realtors?
            </h3>
            <p className="text-xs sm:text-sm text-[#B8B8B8] max-w-xl">
              Connect with verified premium buyers across Moradabad, Noida, Delhi NCR, and Western UP for maximum property valuation and transparent legal guidance.
            </p>
          </div>
          <button
            type="button"
            onClick={handleOpenSellerPopup}
            className="w-full md:w-auto px-8 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider text-[#050505] shadow-lg shadow-[#D9A928]/25 hover:shadow-xl hover:shadow-[#D9A928]/45 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
            style={{
              background: "linear-gradient(135deg, #F5C85B 0%, #D9A928 65%, #BF8C17 100%)",
            }}
          >
            Submit Seller Enquiry
          </button>
        </div>
      )}

      {/* DEDICATED SEARCH RESULTS SECTION */}
      {hasSearched && (
        <div
          id="search-results-section"
          className="mt-8 pt-8 border-t border-[#D9A928]/20 space-y-6 animate-in fade-in duration-300"
        >
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#0B0B0B] border border-[#D9A928]/30 p-4 rounded-2xl">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#D9A928]" />
                <h3 className="text-base sm:text-lg font-bold text-white">
                  Properties Available in &quot;{searchedLocation}&quot;
                </h3>
              </div>
              <p className="text-xs text-[#B8B8B8] mt-0.5">
                Found {searchResults.length} {searchResults.length === 1 ? "matching property" : "matching properties"}
              </p>
            </div>

            <button
              type="button"
              onClick={handleClearSearch}
              className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-[#F5C85B] transition-colors cursor-pointer self-start sm:self-auto px-3 py-1.5 rounded-lg border border-gray-800 hover:border-[#D9A928]/40"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear Search</span>
            </button>
          </div>

          {/* Results Grid or Empty State */}
          {searchResults.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {searchResults.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onViewDetails={(p) => setSelectedProperty(p)}
                />
              ))}
            </div>
          ) : (
            <div className="py-12 px-6 rounded-2xl bg-[#0B0B0B] border border-[#D9A928]/20 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#141414] border border-[#D9A928]/40 flex items-center justify-center text-[#F5C85B] mx-auto">
                <Home className="w-7 h-7 text-[#D9A928]" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base sm:text-lg font-bold text-white">
                  No properties found in this location
                </h4>
                <p className="text-xs sm:text-sm text-[#B8B8B8] max-w-md mx-auto">
                  No properties currently match &quot;{searchedLocation}&quot;. Try another city or location such as Moradabad, Noida, Hapur, Rampur, Delhi, or Ghaziabad.
                </p>
              </div>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#141414] border border-[#D9A928]/40 text-[#F5C85B] hover:bg-[#D9A928]/10 transition-colors cursor-pointer"
                >
                  Clear Filters & Explore All
                </button>
                <button
                  type="button"
                  onClick={handleOpenSellerPopup}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-[#050505] cursor-pointer"
                  style={{
                    background:
                      "linear-gradient(135deg, #F5C85B 0%, #D9A928 65%, #BF8C17 100%)",
                  }}
                >
                  Enquire for this Location
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Property Details Modal when clicking View Details from search */}
      {selectedProperty && (
        <PropertyDetails
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
        />
      )}
    </div>
  );
}
