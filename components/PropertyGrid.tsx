"use client";

import { useState, useEffect } from "react";
import { Property, PropertyFilters } from "@/lib/types";
import PropertyCard from "./PropertyCard";
import PropertyDetails from "./PropertyDetails";
import {
  Building2,
  Filter,
  Search,
  Sparkles,
  RefreshCw,
  AlertCircle,
  X,
  PhoneCall,
  CheckCircle2,
} from "lucide-react";

interface PropertyGridProps {
  initialProperties?: Property[];
}

export default function PropertyGrid({ initialProperties = [] }: PropertyGridProps) {
  const [properties, setProperties] = useState<Property[]>(initialProperties);
  const [loading, setLoading] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  // Filters
  const [search, setSearch] = useState("");
  const [propertyType, setPropertyType] = useState("all");
  const [listingType, setListingType] = useState("all");
  const [sortBy, setSortBy] = useState<"latest" | "price-asc" | "price-desc">("latest");

  // Load properties from API
  const fetchProperties = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      params.set("onlyPublished", "true");
      params.set("city", "Meerut");
      if (propertyType !== "all") params.set("propertyType", propertyType);
      if (listingType !== "all") params.set("listingType", listingType);
      if (search.trim()) params.set("search", search.trim());
      if (sortBy) params.set("sortBy", sortBy);

      const res = await fetch(`/api/properties?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setProperties(data.properties || []);
      }
    } catch (err) {
      console.error("Failed to fetch properties:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, [propertyType, listingType, sortBy]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchProperties();
  };

  return (
    <section id="properties" className="py-20 bg-[#050505] relative overflow-hidden">
      <div id="buy" className="scroll-mt-24" />
      {/* Decorative Golden Ambient Background */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#D9A928]/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D9A928]/40 bg-[#0B0B0B] mb-4 shadow-md shadow-black/60">
            <Sparkles className="w-3.5 h-3.5 text-[#F5C85B]" />
            <span className="text-xs font-semibold tracking-widest text-[#F5C85B] uppercase">
              MEERUT LUXURY PORTFOLIO
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Explore Properties in{" "}
            <span className="gold-gradient-text inline-block">Meerut</span>
          </h2>

          <p className="text-base sm:text-lg text-[#B8B8B8] leading-relaxed">
            Discover premium residential and commercial properties available for buying and investment in Meerut.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-[#0B0B0B] border border-[#D9A928]/30 rounded-2xl p-4 sm:p-5 mb-10 shadow-xl shadow-black/80">
          <form
            onSubmit={handleSearchSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-center"
          >
            {/* Search Input */}
            <div className="lg:col-span-5 relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by locality (e.g. Shastri Nagar) or title..."
                className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D9A928]"
              />
            </div>

            {/* Property Type Filter */}
            <div className="lg:col-span-3">
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                aria-label="Filter by Property Type"
                className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#D9A928] cursor-pointer"
              >
                <option value="all">All Property Types</option>
                <option value="Residential House">Residential House</option>
                <option value="Luxury Villa">Luxury Villa</option>
                <option value="Apartment">Apartment & Flat</option>
                <option value="Penthouse">Penthouse</option>
                <option value="Commercial">Commercial Space</option>
                <option value="Plots">Plots & Land</option>
              </select>
            </div>

            {/* Listing Type Filter */}
            <div className="lg:col-span-2">
              <select
                value={listingType}
                onChange={(e) => setListingType(e.target.value)}
                aria-label="Filter by Listing Intent"
                className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#D9A928] cursor-pointer"
              >
                <option value="all">Buy & Rent</option>
                <option value="For Sale">For Sale</option>
                <option value="For Rent">For Rent</option>
              </select>
            </div>

            {/* Sort Filter */}
            <div className="lg:col-span-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                aria-label="Sort Properties"
                className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#D9A928] cursor-pointer"
              >
                <option value="latest">Latest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </form>
        </div>

        {/* Property Grid Display */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400 gap-3">
            <RefreshCw className="w-8 h-8 animate-spin text-[#D9A928]" />
            <p className="text-sm">Fetching verified Meerut properties...</p>
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-20 bg-[#0B0B0B] border border-gray-800 rounded-2xl p-8 max-w-xl mx-auto">
            <AlertCircle className="w-10 h-10 text-[#D9A928] mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white mb-2">No Properties Found</h3>
            <p className="text-sm text-[#B8B8B8] mb-6">
              No published properties matched your current filter selection in Meerut.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setPropertyType("all");
                setListingType("all");
                setSortBy("latest");
              }}
              className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#050505] gold-gradient-bg"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onViewDetails={(prop) => setSelectedProperty(prop)}
                onEnquire={(prop) => {
                  window.dispatchEvent(
                    new CustomEvent("open-contact-popup", {
                      detail: {
                        property: prop,
                        source: "property_card",
                      },
                    })
                  );
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Property Details Modal */}
      {selectedProperty && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fade-in">
          <div className="relative bg-[#0B0B0B] border border-[#D9A928]/40 rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl shadow-black">
            <PropertyDetails
              property={selectedProperty}
              isModal={true}
              onClose={() => setSelectedProperty(null)}
            />
          </div>
        </div>
      )}
    </section>
  );
}
