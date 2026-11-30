"use client";

import { useState } from "react";
import { Search, MapPin, Building2, Tag, ChevronDown } from "lucide-react";

export default function PropertySearch() {
  const [transactionType, setTransactionType] = useState<"buy" | "sell">("buy");
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("all");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Searching properties:", { transactionType, location, propertyType });
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Transaction Type Tabs */}
      <div className="flex items-center gap-2 mb-3">
        <button
          type="button"
          onClick={() => setTransactionType("buy")}
          className={`px-6 py-2.5 rounded-t-lg font-medium text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 ${
            transactionType === "buy"
              ? "bg-[#0B0B0B] text-[#F5C85B] border-t-2 border-[#D9A928] shadow-md shadow-black/40"
              : "bg-black/60 text-gray-400 hover:text-white hover:bg-black/80"
          }`}
        >
          Buy Property
        </button>
        <button
          type="button"
          onClick={() => setTransactionType("sell")}
          className={`px-6 py-2.5 rounded-t-lg font-medium text-xs sm:text-sm uppercase tracking-wider transition-all duration-200 ${
            transactionType === "sell"
              ? "bg-[#0B0B0B] text-[#F5C85B] border-t-2 border-[#D9A928] shadow-md shadow-black/40"
              : "bg-black/60 text-gray-400 hover:text-white hover:bg-black/80"
          }`}
        >
          Sell Property
        </button>
      </div>

      {/* Main Search Bar Card */}
      <form
        onSubmit={handleSearch}
        className="bg-[#0B0B0B]/90 backdrop-blur-xl border border-[#D9A928]/30 rounded-2xl p-4 sm:p-5 shadow-2xl shadow-black/80 hover:border-[#D9A928]/50 transition-all duration-300"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Field 1: Location */}
          <div className="md:col-span-4 relative group">
            <label className="block text-xs font-semibold text-[#B8B8B8] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#D9A928]" />
              <span>Location</span>
            </label>
            <div className="relative">
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City, Neighborhood or Zip..."
                className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D9A928] transition-all"
              />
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
                <option value="villa" className="bg-[#141414] text-white">Luxury Villa</option>
                <option value="apartment" className="bg-[#141414] text-white">Apartment & Flat</option>
                <option value="penthouse" className="bg-[#141414] text-white">Penthouse</option>
                <option value="commercial" className="bg-[#141414] text-white">Commercial Space</option>
                <option value="plot" className="bg-[#141414] text-white">Plots & Land</option>
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Field 3: Buy / Sell Selection */}
          <div className="md:col-span-2 relative group">
            <label className="block text-xs font-semibold text-[#B8B8B8] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-[#D9A928]" />
              <span>Intent</span>
            </label>
            <div className="relative">
              <select
                value={transactionType}
                onChange={(e) => setTransactionType(e.target.value as "buy" | "sell")}
                className="w-full appearance-none bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#D9A928] transition-all cursor-pointer"
              >
                <option value="buy" className="bg-[#141414] text-white">Buy</option>
                <option value="sell" className="bg-[#141414] text-white">Sell</option>
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Golden "Search Property" CTA Button */}
          <div className="md:col-span-3 pt-1 md:pt-5">
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider text-[#050505] shadow-lg shadow-[#D9A928]/25 hover:shadow-xl hover:shadow-[#D9A928]/45 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
              style={{
                background: "linear-gradient(135deg, #F5C85B 0%, #D9A928 65%, #BF8C17 100%)",
              }}
            >
              <Search className="w-4 h-4 text-[#050505] stroke-[2.5]" />
              <span>Search Property</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
