"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  ShieldCheck,
  Users,
  Building2,
  Compass,
  SlidersHorizontal,
  CheckCircle2,
  HeartHandshake,
  ArrowRight,
  PhoneCall,
  MapPin,
  Lock,
} from "lucide-react";

export default function AboutSection() {
  const handleOpenContact = () => {
    window.dispatchEvent(
      new CustomEvent("open-contact-popup", {
        detail: {
          source: "about_section_cta",
        },
      })
    );
  };

  const keyHighlights = [
    {
      title: "Trusted Property Guidance",
      description: "Expert advice and verified documentation for every property.",
      icon: ShieldCheck,
    },
    {
      title: "Customer-First Approach",
      description: "Dedicated consultants prioritizing your long-term satisfaction.",
      icon: Users,
    },
    {
      title: "Residential & Commercial",
      description: "Extensive selection of luxury houses, plots, villas, and commercial spaces.",
      icon: Building2,
    },
    {
      title: "Personalized Assistance",
      description: "Custom recommendations tailored to your vision and budget.",
      icon: HeartHandshake,
    },
  ];

  const whyChooseUsCards = [
    {
      step: "01",
      title: "Trusted Guidance",
      description:
        "Get assistance throughout your property buying and selling journey with complete peace of mind.",
      icon: Compass,
      tag: "Verified Support",
    },
    {
      step: "02",
      title: "Personalized Solutions",
      description:
        "Find property options according to your needs, preferences, and budget without compromise.",
      icon: SlidersHorizontal,
      tag: "Tailored Matches",
    },
    {
      step: "03",
      title: "Transparent Process",
      description:
        "Experience clear communication, ethical negotiations, and straightforward property information.",
      icon: CheckCircle2,
      tag: "Zero Hidden Terms",
    },
    {
      step: "04",
      title: "Customer-Focused Service",
      description:
        "We prioritize your requirements and empower you with market insights to make informed decisions.",
      icon: HeartHandshake,
      tag: "Client-Centric",
    },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-28 bg-[#050505] overflow-hidden scroll-mt-20">
      {/* Decorative Golden Ambient Gradients */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#D9A928]/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#D9A928]/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ========================================================= */}
        {/* PART 1: Main About Us Story (Two-Column Layout)           */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Narrative Content */}
          <div className="lg:col-span-7 space-y-6">
            {/* Section Label Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D9A928]/40 bg-[#0B0B0B] shadow-md shadow-black/60">
              <Sparkles className="w-3.5 h-3.5 text-[#F5C85B]" />
              <span className="text-xs font-semibold tracking-widest text-[#F5C85B] uppercase">
                ABOUT HG SQUARE REALTORS
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.2]">
              Your Trusted Partner in Finding the{" "}
              <span className="gold-gradient-text inline-block">Perfect Property.</span>
            </h2>

            {/* Description Paragraphs */}
            <div className="space-y-4 text-sm sm:text-base text-[#B8B8B8] leading-relaxed">
              <p>
                At <strong className="text-white font-semibold">HG Square Realtors</strong>, we believe that
                finding the right property is more than just a transaction — it&apos;s about finding a
                place where your future begins. We help individuals, families, and investors discover
                the right real estate opportunities with confidence.
              </p>
              <p>
                Whether you are looking to buy your dream home, sell your property, or explore
                investment opportunities, our goal is to make your real estate journey simple,
                transparent, and stress-free.
              </p>
              <p>
                With a customer-first approach, personalized guidance, and a focus on building
                long-term relationships, <strong className="text-white font-semibold">HG Square Realtors</strong>{" "}
                aims to make every property decision a confident one.
              </p>
            </div>

            {/* Key Highlights Grid */}
            <div className="pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {keyHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="p-3.5 rounded-2xl bg-[#0B0B0B] border border-[#D9A928]/25 hover:border-[#D9A928]/60 transition-all duration-300 group shadow-md shadow-black/40"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[#141414] border border-[#D9A928]/30 flex items-center justify-center text-[#F5C85B] shrink-0 group-hover:bg-[#D9A928]/15 group-hover:scale-105 transition-all">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#F5C85B] transition-colors">
                            {item.title}
                          </h4>
                          <p className="text-[11px] sm:text-xs text-[#B8B8B8] mt-0.5 leading-snug">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Premium Architectural Visual */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Golden Glow Border Frame */}
              <div className="relative rounded-3xl p-2 bg-gradient-to-b from-[#D9A928]/40 via-[#D9A928]/15 to-transparent border border-[#D9A928]/30 shadow-2xl shadow-black">
                <div className="relative h-[420px] sm:h-[480px] w-full rounded-2xl overflow-hidden bg-[#0B0B0B]">
                  <Image
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85"
                    alt="HG Square Realtors - Luxury Real Estate Property"
                    fill
                    className="object-cover object-center transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 450px"
                  />
                  {/* Subtle dark gradient overlay for luxury contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />

                  {/* Floating Top Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#050505]/85 backdrop-blur-md border border-[#D9A928]/40 text-[11px] font-semibold text-[#F5C85B] shadow-lg">
                      <Sparkles className="w-3 h-3 text-[#D9A928]" />
                      <span>Property Buying & Selling Platform</span>
                    </div>
                  </div>

                  {/* Floating Bottom Card: Verified Brand Assurance */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 p-4 rounded-xl bg-[#0B0B0B]/90 backdrop-blur-md border border-[#D9A928]/40 shadow-xl">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-xl bg-[#141414] border border-[#D9A928]/50 flex items-center justify-center text-[#F5C85B] shrink-0">
                          <ShieldCheck className="w-5 h-5 text-[#D9A928]" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white uppercase tracking-wider">
                            HG Square Realtors
                          </p>
                          <p className="text-[11px] text-[#B8B8B8]">
                            Meerut & NCR Property Advisory
                          </p>
                        </div>
                      </div>
                      <div className="hidden sm:flex items-center gap-1 text-[11px] text-[#F5C85B] font-semibold px-2.5 py-1 rounded-md bg-[#D9A928]/10 border border-[#D9A928]/30">
                        <Lock className="w-3 h-3" />
                        <span>Verified</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* PART 2: Why Choose HG Square Realtors?                    */}
        {/* ========================================================= */}
        <div className="mt-24 sm:mt-28">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#D9A928]/40 bg-[#0B0B0B] text-xs font-semibold text-[#F5C85B] uppercase tracking-wider">
              <span>OUR ADVANTAGE</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
              Why Choose{" "}
              <span className="gold-gradient-text inline-block">HG Square Realtors?</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#B8B8B8] leading-relaxed">
              We stand apart through integrity, transparent dealings, and committed assistance for
              every client from first consultation to final property possession.
            </p>
          </div>

          {/* 4 Feature Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUsCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="relative p-6 rounded-2xl bg-[#0B0B0B] border border-[#D9A928]/25 hover:border-[#D9A928]/70 hover:-translate-y-1.5 transition-all duration-300 shadow-xl shadow-black/60 group flex flex-col justify-between"
                >
                  {/* Subtle Top-Right Step Label */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#141414] border border-[#D9A928]/30 flex items-center justify-center text-[#F5C85B] group-hover:bg-[#D9A928]/15 group-hover:border-[#F5C85B] transition-all">
                      <Icon className="w-5 h-5 text-[#D9A928]" />
                    </div>
                    <span className="text-xs font-mono font-bold text-[#D9A928]/50 group-hover:text-[#F5C85B] transition-colors">
                      {card.step}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="space-y-2 mb-4">
                    <span className="inline-block text-[10px] uppercase font-bold text-[#F5C85B] tracking-wider">
                      {card.tag}
                    </span>
                    <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-[#F5C85B] transition-colors">
                      {card.title}
                    </h4>
                    <p className="text-xs text-[#B8B8B8] leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  {/* Subtle Card Accent Bar */}
                  <div className="h-[2px] w-12 bg-gradient-to-r from-[#D9A928] to-transparent rounded-full group-hover:w-full transition-all duration-500" />
                </div>
              );
            })}
          </div>
        </div>

        {/* ========================================================= */}
        {/* PART 3: Conversion-Focused Call to Action Banner          */}
        {/* ========================================================= */}
        <div id="sell" className="scroll-mt-24" />
        <div className="mt-20 sm:mt-24">
          <div className="relative rounded-3xl p-8 sm:p-12 lg:p-14 overflow-hidden border border-[#D9A928]/40 bg-gradient-to-r from-[#0B0B0B] via-[#121212] to-[#0B0B0B] shadow-2xl shadow-black">
            {/* Ambient Background Gold Glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#D9A928]/20 via-transparent to-transparent pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-[#D9A928]/15 via-transparent to-transparent pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D9A928]/40 bg-[#050505]/80 text-xs font-semibold text-[#F5C85B] uppercase tracking-wider shadow-md">
                <Sparkles className="w-3.5 h-3.5 text-[#D9A928]" />
                <span>START YOUR PROPERTY JOURNEY</span>
              </div>

              {/* Heading */}
              <h3 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
                Let&apos;s Find Your{" "}
                <span className="gold-gradient-text inline-block">Perfect Property</span> Together.
              </h3>

              {/* Description */}
              <p className="text-sm sm:text-base text-[#B8B8B8] leading-relaxed max-w-2xl mx-auto">
                Have a property in mind or looking for the right real estate opportunity? Connect with{" "}
                <strong className="text-white">HG Square Realtors</strong> and let us help you take the
                next step.
              </p>

              {/* Dual CTA Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
                {/* CTA 1: Explore Properties */}
                <Link
                  href="#buy"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider text-[#050505] transition-all duration-300 shadow-xl shadow-[#D9A928]/25 hover:shadow-2xl hover:shadow-[#D9A928]/45 hover:-translate-y-0.5 active:translate-y-0"
                  style={{
                    background:
                      "linear-gradient(135deg, #F5C85B 0%, #D9A928 65%, #BF8C17 100%)",
                  }}
                >
                  <span>Explore Properties</span>
                  <ArrowRight className="w-4 h-4 text-[#050505] stroke-[2.5]" />
                </Link>

                {/* CTA 2: Contact Our Team */}
                <button
                  type="button"
                  onClick={handleOpenContact}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider text-[#F5C85B] border border-[#D9A928]/60 bg-[#050505]/70 hover:bg-[#D9A928]/15 hover:border-[#F5C85B] transition-all duration-300 shadow-lg shadow-black/60 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 text-[#D9A928]" />
                  <span>Contact Our Team</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
