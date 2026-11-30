"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ArrowUpRight, PhoneCall } from "lucide-react";
import GetInTouchPopup from "./GetInTouchPopup";

interface NavLinkItem {
  name: string;
  href: string;
}

const navLinks: NavLinkItem[] = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Buy Property", href: "#buy" },
  { name: "Sell Property", href: "#sell" },
  { name: "Contact Us", href: "#contact" },
];

export default function Navbar() {
  const [activeLink, setActiveLink] = useState("Home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 border-b ${
        isScrolled
          ? "bg-[#050505]/95 backdrop-blur-md border-[#D9A928]/30 shadow-lg shadow-black/50"
          : "bg-[#050505] border-[#D9A928]/20"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-24">
          {/* Left Side: Official HG Square Realtors Logo */}
          <Link href="#home" className="flex items-center gap-3 group focus:outline-none">
            <div className="relative h-12 sm:h-16 w-36 sm:w-48 transition-transform duration-300 group-hover:scale-[1.02]">
              <Image
                src="/logo.png"
                alt="HG Square Realtors Logo"
                fill
                priority
                className="object-contain object-left"
                sizes="(max-width: 640px) 144px, 192px"
              />
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-8">
            {navLinks.map((link) => {
              const isActive = activeLink === link.name;
              const isContact = link.name === "Contact Us";

              if (isContact) {
                return (
                  <button
                    key={link.name}
                    type="button"
                    onClick={() => {
                      setActiveLink(link.name);
                      setIsPopupOpen(true);
                    }}
                    className={`relative py-2 px-3 text-sm font-medium transition-colors duration-200 group cursor-pointer ${
                      isActive ? "text-[#F5C85B]" : "text-gray-300 hover:text-white"
                    }`}
                  >
                    <span>{link.name}</span>
                    <span
                      className={`absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-[#D9A928] to-[#F5C85B] transition-all duration-300 rounded-full ${
                        isActive
                          ? "opacity-100 scale-x-100"
                          : "opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100"
                      }`}
                    />
                  </button>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setActiveLink(link.name)}
                  className={`relative py-2 px-3 text-sm font-medium transition-colors duration-200 group ${
                    isActive ? "text-[#F5C85B]" : "text-gray-300 hover:text-white"
                  }`}
                >
                  <span>{link.name}</span>
                  {/* Golden underline with smooth expand animation */}
                  <span
                    className={`absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-[#D9A928] to-[#F5C85B] transition-all duration-300 rounded-full ${
                      isActive ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right Side: Golden "Get In Touch" Button */}
          <div className="hidden md:flex items-center">
            <button
              type="button"
              onClick={() => setIsPopupOpen(true)}
              className="relative inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide uppercase text-[#050505] transition-all duration-300 overflow-hidden shadow-md shadow-[#D9A928]/20 hover:shadow-lg hover:shadow-[#D9A928]/40 hover:-translate-y-0.5 cursor-pointer"
              style={{
                background: "linear-gradient(135deg, #F5C85B 0%, #D9A928 65%, #BF8C17 100%)",
              }}
            >
              <PhoneCall className="w-4 h-4 text-[#050505]" />
              <span>Get In Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#050505] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-lg border border-[#D9A928]/30 bg-[#0B0B0B] text-gray-300 hover:text-[#F5C85B] hover:border-[#F5C85B] focus:outline-none transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-[#F5C85B]" />
              ) : (
                <Menu className="w-6 h-6 text-[#F5C85B]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-[#D9A928]/20 bg-[#0B0B0B] px-4 pt-3 pb-6 space-y-2 transition-all">
          {navLinks.map((link) => {
            const isActive = activeLink === link.name;
            const isContact = link.name === "Contact Us";

            if (isContact) {
              return (
                <button
                  key={link.name}
                  type="button"
                  onClick={() => {
                    setActiveLink(link.name);
                    setIsMobileMenuOpen(false);
                    setIsPopupOpen(true);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-md text-base font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#D9A928]/15 text-[#F5C85B] border-l-4 border-[#D9A928]"
                      : "text-gray-300 hover:bg-[#151515] hover:text-white"
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-[#D9A928]" />}
                </button>
              );
            }

            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => {
                  setActiveLink(link.name);
                  setIsMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between px-4 py-3 rounded-md text-base font-medium transition-all ${
                  isActive
                    ? "bg-[#D9A928]/15 text-[#F5C85B] border-l-4 border-[#D9A928]"
                    : "text-gray-300 hover:bg-[#151515] hover:text-white"
                }`}
              >
                <span>{link.name}</span>
                {isActive && <span className="w-2 h-2 rounded-full bg-[#D9A928]" />}
              </Link>
            );
          })}

          <div className="pt-4 mt-2 border-t border-[#D9A928]/20">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsPopupOpen(true);
              }}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold tracking-wide uppercase text-[#050505] transition-all shadow-md shadow-[#D9A928]/20 hover:shadow-lg cursor-pointer"
              style={{
                background: "linear-gradient(135deg, #F5C85B 0%, #D9A928 65%, #BF8C17 100%)",
              }}
            >
              <PhoneCall className="w-4 h-4 text-[#050505]" />
              <span>Get In Touch</span>
              <ArrowUpRight className="w-4 h-4 text-[#050505]" />
            </button>
          </div>
        </div>
      )}

      {/* Get In Touch Popup Dialog */}
      <GetInTouchPopup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </header>
  );
}
