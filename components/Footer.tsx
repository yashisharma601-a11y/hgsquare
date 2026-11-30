"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#050505] text-[#B8B8B8] border-t border-[#D9A928]/25 relative overflow-hidden">
      {/* Decorative Golden Top Glow Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#D9A928]/60 to-transparent" />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1 – Company */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="#home" className="inline-block group focus:outline-none">
              <div className="relative h-14 sm:h-16 w-44 sm:w-52 transition-transform duration-300 group-hover:scale-[1.02]">
                <Image
                  src="/logo.png"
                  alt="HG Square Realtors Logo"
                  fill
                  className="object-contain object-left"
                  sizes="(max-width: 640px) 176px, 208px"
                />
              </div>
            </Link>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B0B0B] border border-[#D9A928]/30 text-xs font-semibold text-[#F5C85B] uppercase tracking-wider">
              <span>Property Buying & Selling Platform</span>
            </div>

            <p className="text-sm leading-relaxed text-[#B8B8B8] max-w-sm">
              HG Square Realtors is your premier destination for high-end residential, commercial, and investment properties. We connect buyers and sellers with utmost transparency, expertise, and luxury standards.
            </p>

            {/* Social Media Links */}
            <div className="pt-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-white mb-3">Connect With Us</p>
              <div className="flex items-center space-x-3">
                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#0B0B0B] border border-[#D9A928]/30 flex items-center justify-center text-gray-400 hover:text-[#F5C85B] hover:border-[#F5C85B] hover:bg-[#D9A928]/10 transition-all duration-300"
                  aria-label="Instagram"
                >
                  <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                {/* Facebook */}
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#0B0B0B] border border-[#D9A928]/30 flex items-center justify-center text-gray-400 hover:text-[#F5C85B] hover:border-[#F5C85B] hover:bg-[#D9A928]/10 transition-all duration-300"
                  aria-label="Facebook"
                >
                  <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                {/* LinkedIn */}
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#0B0B0B] border border-[#D9A928]/30 flex items-center justify-center text-gray-400 hover:text-[#F5C85B] hover:border-[#F5C85B] hover:bg-[#D9A928]/10 transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
                {/* YouTube */}
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#0B0B0B] border border-[#D9A928]/30 flex items-center justify-center text-gray-400 hover:text-[#F5C85B] hover:border-[#F5C85B] hover:bg-[#D9A928]/10 transition-all duration-300"
                  aria-label="YouTube"
                >
                  <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                    <polygon points="10 15 15 12 10 9 10 15" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2 – Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider border-b border-[#D9A928]/20 pb-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D9A928]" />
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: "Home", href: "#home" },
                { name: "About Us", href: "#about" },
                { name: "Buy Property", href: "#buy" },
                { name: "Sell Property", href: "#sell" },
                { name: "Contact Us", href: "#contact" },
              ].map((link) => (
                <li key={link.name}>
                  {link.name === "Contact Us" ? (
                    <button
                      type="button"
                      onClick={() => {
                        window.dispatchEvent(new CustomEvent("open-contact-popup"));
                      }}
                      className="inline-flex items-center gap-1.5 text-[#B8B8B8] hover:text-[#F5C85B] hover:translate-x-1 transition-all duration-200 cursor-pointer"
                    >
                      <ArrowRight className="w-3 h-3 text-[#D9A928] opacity-60" />
                      <span>{link.name}</span>
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-1.5 text-[#B8B8B8] hover:text-[#F5C85B] hover:translate-x-1 transition-all duration-200"
                    >
                      <ArrowRight className="w-3 h-3 text-[#D9A928] opacity-60" />
                      <span>{link.name}</span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 – Property Categories */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider border-b border-[#D9A928]/20 pb-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D9A928]" />
              Property Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                "Residential Properties",
                "Commercial Properties",
                "Apartments",
                "Villas",
                "Plots & Land",
              ].map((category) => (
                <li key={category}>
                  <Link
                    href="#buy"
                    className="inline-flex items-center gap-1.5 text-[#B8B8B8] hover:text-[#F5C85B] hover:translate-x-1 transition-all duration-200"
                  >
                    <ArrowRight className="w-3 h-3 text-[#D9A928] opacity-60" />
                    <span>{category}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 – Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider border-b border-[#D9A928]/20 pb-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D9A928]" />
              Contact Information
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#0B0B0B] border border-[#D9A928]/30 flex items-center justify-center shrink-0 mt-0.5 text-[#F5C85B]">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-gray-400 block font-medium">Phone Number</span>
                  <span className="text-white font-medium">[Phone Number Placeholder]</span>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#0B0B0B] border border-[#D9A928]/30 flex items-center justify-center shrink-0 mt-0.5 text-[#F5C85B]">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-gray-400 block font-medium">Email Address</span>
                  <span className="text-white font-medium">[Email Address Placeholder]</span>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#0B0B0B] border border-[#D9A928]/30 flex items-center justify-center shrink-0 mt-0.5 text-[#F5C85B]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-gray-400 block font-medium">Office Address</span>
                  <span className="text-white font-medium">[Office Address Placeholder]</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Subtle Gold Divider */}
        <div className="my-10 border-t border-[#D9A928]/15" />

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B8B8B8]">
          <div className="flex items-center gap-2">
            <span>Copyright © 2026 HG Square Realtors. All Rights Reserved.</span>
          </div>

          <div className="flex items-center space-x-6">
            <Link
              href="#privacy"
              className="hover:text-[#F5C85B] transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            <span className="text-[#D9A928]/40">•</span>
            <Link
              href="#terms"
              className="hover:text-[#F5C85B] transition-colors duration-200"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
