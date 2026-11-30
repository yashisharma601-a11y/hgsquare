"use client";

import { useState, useEffect } from "react";
import { Property } from "@/lib/types";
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
  MapPin,
  ChevronDown,
  RotateCcw,
  SlidersHorizontal,
} from "lucide-react";

interface PropertyGridProps {
  initialProperties?: Property[];
}

const CITIES = [
  "All Locations",
  "Moradabad",
  "Noida",
  "Hapur",
  "Rampur",
  "Delhi",
  "Ghaziabad",
];

export default function PropertyGrid({ initialProperties = [] }: PropertyGridProps) {
  const [properties, setProperties] = useState<Property[]>(initialProperties);
  const [loading, setLoading] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  // Filters State
  const [selectedCity, setSelectedCity] = useState("All Locations");
  const [search, setSearch] = useState("");
  const [propertyType, setPropertyType] = useState("all");
  const [listingType, setListingType] = useState("all");
  const [budgetRange, setBudgetRange] = useState("all");
  const [bhk, setBhk] = useState("all");
  const [sortBy, setSortBy] = useState<"latest" | "price-asc" | "price-desc">("latest");

  // Load properties from API
  const fetchProperties = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      params.set("onlyPublished", "true");

      if (selectedCity !== "All Locations") {
        params.set("city", selectedCity);
      }
      if (propertyType !== "all") {
        params.set("propertyType", propertyType);
      }
      if (listingType !== "all") {
        params.set("listingType", listingType);
      }
      if (bhk !== "all") {
        params.set("bhk", bhk);
      }
      if (search.trim()) {
        params.set("search", search.trim());
      }
      if (sortBy) {
        params.set("sortBy", sortBy);
      }

      // Budget Range Filtering
      if (budgetRange === "under-50l") {
        params.set("maxPrice", "5000000");
      } else if (budgetRange === "50l-1cr") {
        params.set("minPrice", "5000000");
        params.set("maxPrice", "10000000");
      } else if (budgetRange === "1cr-2cr") {
        params.set("minPrice", "10000000");
        params.set("maxPrice", "20000000");
      } else if (budgetRange === "above-2cr") {
        params.set("minPrice", "20000000");
      }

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
  }, [selectedCity, propertyType, listingType, budgetRange, bhk, sortBy]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchProperties();
  };

  const resetAllFilters = () => {
    setSelectedCity("All Locations");
    setSearch("");
    setPropertyType("all");
    setListingType("all");
    setBudgetRange("all");
    setBhk("all");
    setSortBy("latest");
  };

  const hasActiveFilters =
    selectedCity !== "All Locations" ||
    search.trim() !== "" ||
    propertyType !== "all" ||
    listingType !== "all" ||
    budgetRange !== "all" ||
    bhk !== "all" ||
    sortBy !== "latest";

  return (
    <section id="properties" className="py-20 sm:py-28 bg-[#050505] relative overflow-hidden">
      <div id="buy" className="scroll-mt-24" />

      {/* Decorative Golden Ambient Background */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#D9A928]/8 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D9A928]/40 bg-[#0B0B0B] mb-4 shadow-md shadow-black/60">
            <Sparkles className="w-3.5 h-3.5 text-[#F5C85B]" />
            <span className="text-xs font-semibold tracking-widest text-[#F5C85B] uppercase">
              CURATED REAL ESTATE PORTFOLIO
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4 leading-tight">
            Discover Properties That Match{" "}
            <span className="gold-gradient-text inline-block">Your Lifestyle</span>
          </h2>

          <p className="text-sm sm:text-base text-[#B8B8B8] leading-relaxed max-w-2xl mx-auto">
            Explore carefully selected residential and commercial property opportunities across prime
            locations.
          </p>
        </div>

        {/* City Filter Pills */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none">
          {CITIES.map((city) => {
            const isActive = selectedCity === city;
            return (
              <button
                key={city}
                type="button"
                onClick={() => setSelectedCity(city)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-[#D9A928] text-black shadow-lg shadow-[#D9A928]/30 scale-105"
                    : "bg-[#0B0B0B] text-gray-300 border border-gray-800 hover:border-[#D9A928]/60 hover:text-white"
                }`}
              >
                {city === "All Locations" ? "All Locations" : `📍 ${city}`}
              </button>
            );
          })}
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-[#0B0B0B] border border-[#D9A928]/30 rounded-2xl p-4 sm:p-5 mb-10 shadow-xl shadow-black/80 space-y-3.5">
          {/* Top Row: Search Input & Sort */}
          <form
            onSubmit={handleSearchSubmit}
            className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
          >
            {/* Search Input */}
            <div className="sm:col-span-8 lg:col-span-9 relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by title, locality (e.g. Civil Lines, Sector 150), or Property ID (e.g. HG-MBD-001)..."
                className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D9A928] transition-all"
              />
            </div>

            {/* Sort Filter */}
            <div className="sm:col-span-4 lg:col-span-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                aria-label="Sort Properties"
                className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#D9A928] cursor-pointer"
              >
                <option value="latest">Sort: Latest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </form>

          {/* Bottom Row: Detailed Filters */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-gray-900 text-xs">
            {/* Property Type Filter */}
            <div>
              <label className="text-[11px] text-gray-400 block mb-1">Property Type</label>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2 text-white focus:outline-none cursor-pointer"
              >
                <option value="all">All Property Types</option>
                <option value="Independent House">Independent House</option>
                <option value="Apartment">Apartment</option>
                <option value="Residential Plot">Residential Plot</option>
                <option value="Commercial Office">Commercial Office</option>
                <option value="Luxury Villa">Luxury Villa</option>
              </select>
            </div>

            {/* Sale / Rent Filter */}
            <div>
              <label className="text-[11px] text-gray-400 block mb-1">Purpose</label>
              <select
                value={listingType}
                onChange={(e) => setListingType(e.target.value)}
                className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2 text-white focus:outline-none cursor-pointer"
              >
                <option value="all">Buy & Rent</option>
                <option value="For Sale">For Sale</option>
                <option value="For Rent">For Rent</option>
              </select>
            </div>

            {/* Budget Range Filter */}
            <div>
              <label className="text-[11px] text-gray-400 block mb-1">Budget Range</label>
              <select
                value={budgetRange}
                onChange={(e) => setBudgetRange(e.target.value)}
                className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2 text-white focus:outline-none cursor-pointer"
              >
                <option value="all">All Budgets</option>
                <option value="under-50l">Under ₹50 Lakhs</option>
                <option value="50l-1cr">₹50 Lakhs – ₹1 Crore</option>
                <option value="1cr-2cr">₹1 Crore – ₹2 Crores</option>
                <option value="above-2cr">Above ₹2 Crores</option>
              </select>
            </div>

            {/* BHK Filter */}
            <div>
              <label className="text-[11px] text-gray-400 block mb-1">Configuration (BHK)</label>
              <select
                value={bhk}
                onChange={(e) => setBhk(e.target.value)}
                className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2 text-white focus:outline-none cursor-pointer"
              >
                <option value="all">All Configurations</option>
                <option value="2 BHK">2 BHK</option>
                <option value="3 BHK">3 BHK</option>
                <option value="4 BHK">4 BHK</option>
              </select>
            </div>
          </div>

          {/* Reset Filters Indicator if filters active */}
          {hasActiveFilters && (
            <div className="flex items-center justify-between pt-2 border-t border-gray-900/60 text-xs">
              <span className="text-[#B8B8B8] text-[11px]">
                Showing filtered results ({properties.length} {properties.length === 1 ? "property" : "properties"} found)
              </span>
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5C85B] hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset All Filters</span>
              </button>
            </div>
          )}
        </div>

        {/* Property Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-10">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="h-[420px] rounded-2xl bg-[#0B0B0B] border border-gray-900 animate-pulse p-4 space-y-4"
              >
                <div className="h-48 rounded-xl bg-gray-900" />
                <div className="h-6 w-3/4 rounded bg-gray-900" />
                <div className="h-4 w-1/2 rounded bg-gray-900" />
                <div className="h-10 rounded bg-gray-900" />
              </div>
            ))}
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-16 px-4 bg-[#0B0B0B] border border-[#D9A928]/20 rounded-3xl max-w-md mx-auto">
            <AlertCircle className="w-12 h-12 text-[#D9A928] mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white mb-2">No Properties Found</h3>
            <p className="text-xs sm:text-sm text-[#B8B8B8] mb-6">
              No published properties matched your current filter selection. Try adjusting the city or budget range.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#050505] gold-gradient-bg shadow-md cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onViewDetails={(prop) => setSelectedProperty(prop)}
              />
            ))}
          </div>
        )}

        {/* View All Properties Bottom CTA */}
        {properties.length > 0 && (
          <div className="mt-14 sm:mt-16 text-center">
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider text-white border border-[#D9A928]/50 bg-[#0B0B0B] hover:bg-[#D9A928]/15 hover:border-[#F5C85B] hover:text-[#F5C85B] shadow-lg shadow-black/80 transition-all duration-300 cursor-pointer"
            >
              <Building2 className="w-4 h-4 text-[#D9A928]" />
              <span>View All Properties ({properties.length} Available)</span>
            </button>
          </div>
        )}
      </div>

      {/* Property Details Modal (Quick View) */}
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
