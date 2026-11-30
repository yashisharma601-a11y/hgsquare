import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Building, ShieldCheck, Award } from "lucide-react";
import PropertySearch from "./PropertySearch";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#050505]">
      {/* Background Architectural Luxury Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2400&q=85"
          alt="Luxury Architectural Estate - HG Square Realtors"
          fill
          priority
          className="object-cover object-center scale-105 animate-fade-in"
          sizes="100vw"
        />
        {/* Dark Black Luxury Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/95 via-[#050505]/85 to-[#050505]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#D9A928]/10 via-transparent to-transparent pointer-events-none" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 flex flex-col items-center text-center">
        {/* Small Heading with Badge Accent */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D9A928]/40 bg-[#0B0B0B]/80 backdrop-blur-md mb-6 shadow-lg shadow-black/50">
          <Sparkles className="w-3.5 h-3.5 text-[#F5C85B]" />
          <span className="text-xs sm:text-sm font-semibold tracking-widest text-[#F5C85B] uppercase">
            WELCOME TO HG SQUARE REALTORS
          </span>
        </div>

        {/* Tagline Pill */}
        <div className="mb-4">
          <span className="text-xs sm:text-sm font-semibold tracking-wider text-gray-300 uppercase px-3 py-1 rounded border border-white/10 bg-white/5 backdrop-blur-sm">
            Property Buying & Selling Platform
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white max-w-5xl leading-[1.15] mb-6">
          Find Your{" "}
          <span className="gold-gradient-text inline-block drop-shadow-[0_2px_15px_rgba(217,169,40,0.3)]">
            Dream Property
          </span>{" "}
          With Confidence.
        </h1>

        {/* Description */}
        <p className="max-w-2xl text-base sm:text-lg lg:text-xl text-[#B8B8B8] leading-relaxed mb-10 font-normal">
          Discover premium properties, explore the best real estate opportunities, and buy or sell properties with confidence through HG Square Realtors.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-14 w-full sm:w-auto">
          {/* CTA 1: Explore Properties */}
          <Link
            href="#buy"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-sm sm:text-base font-bold uppercase tracking-wider text-[#050505] transition-all duration-300 shadow-xl shadow-[#D9A928]/25 hover:shadow-2xl hover:shadow-[#D9A928]/45 hover:-translate-y-1 active:translate-y-0"
            style={{
              background: "linear-gradient(135deg, #F5C85B 0%, #D9A928 65%, #BF8C17 100%)",
            }}
          >
            <span>Explore Properties</span>
            <ArrowRight className="w-4 h-4 text-[#050505] stroke-[2.5]" />
          </Link>

          {/* CTA 2: Sell Your Property */}
          <Link
            href="#sell"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-sm sm:text-base font-semibold uppercase tracking-wider text-white border border-[#D9A928]/60 bg-[#0B0B0B]/70 hover:bg-[#D9A928]/15 hover:border-[#F5C85B] hover:text-[#F5C85B] backdrop-blur-md transition-all duration-300 shadow-lg shadow-black/60 hover:-translate-y-1 active:translate-y-0"
          >
            <span>Sell Your Property</span>
          </Link>
        </div>

        {/* Property Search Bar Component */}
        <div className="w-full mt-2">
          <PropertySearch />
        </div>

        {/* Trust & Quality Indicators */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-12 max-w-3xl pt-8 border-t border-white/10 w-full text-center">
          <div className="flex flex-col items-center">
            <Building className="w-5 h-5 text-[#D9A928] mb-1.5" />
            <span className="text-xl sm:text-2xl font-bold text-white">500+</span>
            <span className="text-xs text-[#B8B8B8] uppercase tracking-wider">Premium Listings</span>
          </div>
          <div className="flex flex-col items-center">
            <ShieldCheck className="w-5 h-5 text-[#D9A928] mb-1.5" />
            <span className="text-xl sm:text-2xl font-bold text-white">100%</span>
            <span className="text-xs text-[#B8B8B8] uppercase tracking-wider">Verified Properties</span>
          </div>
          <div className="col-span-2 sm:col-span-1 flex flex-col items-center">
            <Award className="w-5 h-5 text-[#D9A928] mb-1.5" />
            <span className="text-xl sm:text-2xl font-bold text-white">5-Star</span>
            <span className="text-xs text-[#B8B8B8] uppercase tracking-wider">Client Advisory</span>
          </div>
        </div>
      </div>
    </section>
  );
}
