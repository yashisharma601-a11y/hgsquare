"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  X,
  Phone,
  User,
  Mail,
  Building,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Sparkles,
  MapPin,
  Calendar,
  Clock,
  IndianRupee,
  Layers,
  Send,
  Trash2,
  PhoneCall,
  Check,
} from "lucide-react";
import { Property, ContactMethod, EnquiryType } from "@/lib/types";
import { formatPriceINR } from "@/lib/format";

interface GetInTouchPopupProps {
  isOpen?: boolean;
  onClose?: () => void;
  initialProperty?: Property | null;
  initialSource?: string;
}

export default function GetInTouchPopup({
  isOpen: controlledIsOpen,
  onClose: controlledOnClose,
  initialProperty: controlledProperty,
  initialSource: controlledSource,
}: GetInTouchPopupProps) {
  const [mounted, setMounted] = useState(false);
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(
    controlledProperty || null
  );
  const [source, setSource] = useState<string>(controlledSource || "navbar_contact");

  // Client-side mount check for createPortal
  useEffect(() => {
    setMounted(true);
  }, []);

  // Update selectedProperty when controlled prop changes
  useEffect(() => {
    if (controlledProperty !== undefined) {
      setSelectedProperty(controlledProperty);
    }
  }, [controlledProperty]);

  // Support both controlled props and global event trigger
  const isOpen = controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen;
  const handleClose = () => {
    if (controlledOnClose) {
      controlledOnClose();
    }
    setInternalIsOpen(false);
  };

  // --- Form State ---
  // Section A: Personal Information
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [contactMethod, setContactMethod] = useState<ContactMethod>("Call");

  // Section B: Property Enquiry Details
  const [enquiryType, setEnquiryType] = useState<EnquiryType>("Buying a Property");
  const [propertyType, setPropertyType] = useState("Apartment / Flat");
  const [preferredLocation, setPreferredLocation] = useState("");
  const [budget, setBudget] = useState("₹50–75 Lakhs");
  const [bhk, setBhk] = useState("3 BHK");
  const [propertySize, setPropertySize] = useState("");
  const [expectedSellingPrice, setExpectedSellingPrice] = useState("");
  const [propertyArea, setPropertyArea] = useState("");
  const [monthlyRentalBudget, setMonthlyRentalBudget] = useState("₹15,000–₹25,000");

  // Section C: Message & Schedule
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [siteVisitDate, setSiteVisitDate] = useState("");
  const [preferredContactTime, setPreferredContactTime] = useState<
    "Morning" | "Afternoon" | "Evening" | "Anytime"
  >("Anytime");

  // Section D: Consent & Status
  const [consent, setConsent] = useState(true);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const modalRef = useRef<HTMLDivElement>(null);

  // Sync state if selectedProperty is set or cleared
  useEffect(() => {
    if (selectedProperty) {
      setPropertyType(selectedProperty.propertyType || "Apartment / Flat");
      setPreferredLocation(`${selectedProperty.locality}, ${selectedProperty.city}`);
      if (selectedProperty.bedrooms) {
        setBhk(`${selectedProperty.bedrooms} BHK`);
      }
      if (selectedProperty.builtUpArea) {
        setPropertySize(`${selectedProperty.builtUpArea} Sq. Ft.`);
      }
      if (selectedProperty.listingType === "For Rent") {
        setEnquiryType("Renting a Property");
      } else {
        setEnquiryType("Buying a Property");
      }
    }
  }, [selectedProperty]);

  // Global event listener for `open-contact-popup`
  useEffect(() => {
    const handleOpenEvent = (e: Event) => {
      const customEvent = e as CustomEvent<{
        property?: Property;
        source?: string;
        enquiryType?: EnquiryType;
      }>;
      if (customEvent.detail?.property) {
        setSelectedProperty(customEvent.detail.property);
        setSource(customEvent.detail.source || "property_card");
      } else {
        setSource(customEvent.detail?.source || "navbar_contact");
      }
      if (customEvent.detail?.enquiryType) {
        setEnquiryType(customEvent.detail.enquiryType);
      }
      setInternalIsOpen(true);
    };

    window.addEventListener("open-contact-popup", handleOpenEvent);
    return () => {
      window.removeEventListener("open-contact-popup", handleOpenEvent);
    };
  }, []);

  // Close on Escape key & cleanly lock/restore body scroll
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow || "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!mounted || !isOpen) return null;

  // Validation
  const validateForm = () => {
    const errs: Record<string, string> = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      errs.fullName = "Please enter your full name (at least 2 characters).";
    }

    const cleanPhone = mobile.replace(/[\s\-\(\)]/g, "");
    const phoneRegex = /^(\+91[\-\s]?)?[0]?(91)?[6789]\d{9}$/;
    if (!cleanPhone || cleanPhone.length < 10 || !phoneRegex.test(cleanPhone)) {
      errs.mobile = "Please provide a valid 10-digit Indian mobile number.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      errs.email = "Please enter a valid email address.";
    }

    if (!enquiryType) {
      errs.enquiryType = "Please select an enquiry category.";
    }

    // Conditional location validation
    if (
      ["Buying a Property", "Selling a Property", "Renting a Property", "Residential Property", "Commercial Property"].includes(
        enquiryType
      ) &&
      !preferredLocation.trim()
    ) {
      errs.preferredLocation = "Please specify the location or locality.";
    }

    // Conditional expected price validation for selling
    if (enquiryType === "Selling a Property" && !expectedSellingPrice.trim()) {
      errs.expectedSellingPrice = "Please enter your expected selling price.";
    }

    if (!message.trim() || message.trim().length < 3) {
      errs.message = "Please write a brief message or describe your requirement.";
    }

    if (!consent) {
      errs.consent = "Please check the consent box to proceed.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    if (!validateForm()) return;

    setLoading(true);

    try {
      const payload = {
        fullName: fullName.trim(),
        mobile: mobile.trim(),
        email: email.trim().toLowerCase(),
        whatsappNumber: whatsappNumber.trim() || undefined,
        city: "Meerut",
        contactMethod,
        enquiryType,
        propertyId: selectedProperty ? selectedProperty.id : undefined,
        propertyTitle: selectedProperty ? selectedProperty.title : undefined,
        propertyType,
        preferredLocation: preferredLocation.trim(),
        budget: enquiryType === "Buying a Property" || enquiryType === "Residential Property" || enquiryType === "Commercial Property" ? budget : undefined,
        bhk: ["Buying a Property", "Selling a Property", "Renting a Property", "Residential Property"].includes(enquiryType) ? bhk : undefined,
        propertySize: propertySize.trim() || undefined,
        expectedSellingPrice: enquiryType === "Selling a Property" ? expectedSellingPrice.trim() : undefined,
        propertyArea: enquiryType === "Selling a Property" ? propertyArea.trim() : undefined,
        monthlyRentalBudget: enquiryType === "Renting a Property" ? monthlyRentalBudget : undefined,
        subject: subject.trim() || (selectedProperty ? `Enquiry for ${selectedProperty.title}` : undefined),
        message: message.trim(),
        siteVisitDate: siteVisitDate || undefined,
        preferredContactTime,
        consent: true,
        source: selectedProperty ? (source || "property_enquiry") : (source || "navbar_contact"),
      };

      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccess(true);
      } else {
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setServerError(data.error || "Failed to submit enquiry. Please try again.");
        }
      }
    } catch (err) {
      setServerError("A network error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetAndClose = () => {
    setSuccess(false);
    setFullName("");
    setMobile("");
    setEmail("");
    setWhatsappNumber("");
    setMessage("");
    setSubject("");
    setSiteVisitDate("");
    setSelectedProperty(null);
    setErrors({});
    setServerError("");
    handleClose();
  };

  const clearSelectedProperty = () => {
    setSelectedProperty(null);
    setSource("navbar_contact");
  };

  const minVisitDate = new Date().toISOString().split("T")[0];

  const modalContent = (
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md transition-opacity duration-300 overflow-y-auto"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 99999,
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleClose();
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-popup-heading"
    >
      {/* Modal Dialog Card */}
      <div
        ref={modalRef}
        className="relative w-[calc(100%-20px)] sm:w-[680px] md:w-[720px] max-w-[720px] my-auto max-h-[90dvh] overflow-y-auto bg-[#0B0B0B] border border-[#D9A928]/40 rounded-3xl p-5 sm:p-7 shadow-2xl shadow-black/95 transition-all duration-300 scale-100 scrollbar-thin scrollbar-thumb-[#D9A928]/40"
      >
        {/* Subtle decorative gold ambient glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#D9A928]/15 via-transparent to-transparent pointer-events-none" />

        {/* Close (X) Button */}
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#141414] border border-gray-800 text-gray-400 hover:text-white hover:border-[#F5C85B] transition-colors cursor-pointer"
          aria-label="Close popup"
        >
          <X className="w-4 h-4" />
        </button>

        {success ? (
          /* Success Message State */
          <div className="py-8 text-center space-y-4 animate-fade-in relative z-10">
            <div className="w-16 h-16 rounded-full bg-[#141414] border-2 border-[#D9A928] flex items-center justify-center text-[#F5C85B] mx-auto shadow-lg shadow-[#D9A928]/25">
              <CheckCircle2 className="w-9 h-9 text-[#F5C85B]" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white tracking-tight">
                Thank You!
              </h3>
              <p className="text-sm text-[#B8B8B8] max-w-md mx-auto leading-relaxed">
                Your enquiry has been received successfully. Our dedicated real estate consultant will contact you shortly.
              </p>
              {selectedProperty && (
                <div className="mt-3 p-3 rounded-xl bg-[#141414] border border-[#D9A928]/30 max-w-sm mx-auto text-left flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-gray-900">
                    <Image
                      src={selectedProperty.images[0] || "/placeholder.jpg"}
                      alt={selectedProperty.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="overflow-hidden text-xs">
                    <p className="text-white font-semibold truncate">{selectedProperty.title}</p>
                    <p className="text-[#F5C85B] font-bold">{formatPriceINR(selectedProperty.price)}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-4 max-w-xs mx-auto">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="w-full py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-[#050505] shadow-lg shadow-[#D9A928]/25 hover:shadow-xl transition-all cursor-pointer"
                style={{
                  background:
                    "linear-gradient(135deg, #F5C85B 0%, #D9A928 65%, #BF8C17 100%)",
                }}
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Enquiry Form State */
          <div className="relative z-10 space-y-5">
            {/* Header */}
            <div className="pr-8">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#141414] border border-[#D9A928]/30 text-[10px] font-bold text-[#F5C85B] uppercase tracking-wider mb-1.5">
                <Sparkles className="w-3 h-3 text-[#D9A928]" />
                <span>HG Square Realtors</span>
              </div>
              <h3
                id="contact-popup-heading"
                className="text-xl sm:text-2xl font-bold text-white tracking-tight"
              >
                {selectedProperty ? "Enquire About Property" : "Get In Touch"}
              </h3>
              <p className="text-xs sm:text-sm text-[#B8B8B8] mt-1">
                {selectedProperty
                  ? "Share your details below to schedule a site visit or receive complete property documentation."
                  : "Looking to buy, sell, or rent? Share your requirements and our property specialists will assist you."}
              </p>
            </div>

            {/* Smart Property Summary Card (if opened from a specific property) */}
            {selectedProperty && (
              <div className="p-3 sm:p-3.5 rounded-2xl bg-gradient-to-r from-[#141414] via-[#161616] to-[#121212] border border-[#D9A928]/40 shadow-md">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#D9A928]/20 text-[11px]">
                  <span className="font-bold text-[#F5C85B] flex items-center gap-1.5 uppercase tracking-wider">
                    <Building className="w-3.5 h-3.5 text-[#D9A928]" />
                    <span>Enquiring About This Property</span>
                  </span>
                  <button
                    type="button"
                    onClick={clearSelectedProperty}
                    className="text-gray-400 hover:text-red-400 text-[10px] underline cursor-pointer flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Clear / General Enquiry</span>
                  </button>
                </div>
                <div className="flex items-center gap-3.5">
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 bg-gray-900 border border-[#D9A928]/30">
                    <Image
                      src={selectedProperty.images[0] || "/placeholder.jpg"}
                      alt={selectedProperty.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs sm:text-sm font-bold text-white truncate">
                      {selectedProperty.title}
                    </h4>
                    <p className="text-[11px] text-[#B8B8B8] flex items-center gap-1 mt-0.5 truncate">
                      <MapPin className="w-3 h-3 text-[#D9A928] shrink-0" />
                      <span>{selectedProperty.locality}, {selectedProperty.city}</span>
                    </p>
                    <div className="flex items-center gap-3 mt-1 text-xs">
                      <span className="font-bold text-[#F5C85B]">
                        {formatPriceINR(selectedProperty.price)}
                      </span>
                      <span className="text-gray-500">•</span>
                      <span className="text-gray-300 font-medium text-[11px]">
                        {selectedProperty.propertyType}
                      </span>
                      {selectedProperty.bedrooms && (
                        <>
                          <span className="text-gray-500">•</span>
                          <span className="text-gray-300 text-[11px]">
                            {selectedProperty.bedrooms} BHK
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Server Error Alert */}
            {serverError && (
              <div className="p-3 rounded-xl bg-red-950/40 border border-red-500/50 flex items-start gap-2.5 text-xs text-red-300">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{serverError}</span>
              </div>
            )}

            {/* The Form */}
            <form onSubmit={handleSubmit} className="space-y-4 text-xs" noValidate>
              {/* SECTION A: Personal Information */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 pb-1 border-b border-[#D9A928]/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D9A928]" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#F5C85B]">
                    1. Personal Information
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Full Name */}
                  <div>
                    <label className="block text-gray-300 font-medium mb-1">
                      Full Name <span className="text-[#D9A928]">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-2.5 w-3.5 h-3.5 text-gray-500" />
                      <input
                        type="text"
                        placeholder="e.g. Rahul Sharma"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors({ ...errors, fullName: "" });
                        }}
                        className={`w-full bg-[#141414] border ${
                          errors.fullName ? "border-red-500" : "border-gray-800 focus:border-[#D9A928]"
                        } rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D9A928] transition-all`}
                      />
                    </div>
                    {errors.fullName && (
                      <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label className="block text-gray-300 font-medium mb-1">
                      Mobile Number <span className="text-[#D9A928]">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute left-3 top-2 text-xs font-semibold text-gray-400 border-r border-gray-700 pr-1.5">
                        +91
                      </div>
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="98765 43210"
                        value={mobile}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, "");
                          setMobile(val);
                          if (errors.mobile) setErrors({ ...errors, mobile: "" });
                        }}
                        className={`w-full bg-[#141414] border ${
                          errors.mobile ? "border-red-500" : "border-gray-800 focus:border-[#D9A928]"
                        } rounded-xl pl-13 pr-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D9A928] transition-all`}
                      />
                    </div>
                    {errors.mobile && (
                      <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.mobile}</span>
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label className="block text-gray-300 font-medium mb-1">
                      Email Address <span className="text-[#D9A928]">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-2.5 w-3.5 h-3.5 text-gray-500" />
                      <input
                        type="email"
                        placeholder="rahul@example.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors({ ...errors, email: "" });
                        }}
                        className={`w-full bg-[#141414] border ${
                          errors.email ? "border-red-500" : "border-gray-800 focus:border-[#D9A928]"
                        } rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D9A928] transition-all`}
                      />
                    </div>
                    {errors.email && (
                      <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* WhatsApp Number (Optional) */}
                  <div>
                    <label className="block text-gray-300 font-medium mb-1">
                      WhatsApp Number <span className="text-gray-500">(Optional)</span>
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-2.5 w-3.5 h-3.5 text-gray-500" />
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="Same as mobile or alternate"
                        value={whatsappNumber}
                        onChange={(e) => setWhatsappNumber(e.target.value.replace(/\D/g, ""))}
                        className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D9A928] transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Preferred Contact Method */}
                <div>
                  <label className="block text-gray-300 font-medium mb-1.5">
                    Preferred Contact Method
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(["Call", "WhatsApp", "Email"] as ContactMethod[]).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setContactMethod(method)}
                        className={`py-1.5 px-3 rounded-xl border text-center transition-all cursor-pointer font-medium ${
                          contactMethod === method
                            ? "bg-[#D9A928]/15 border-[#F5C85B] text-[#F5C85B] font-semibold"
                            : "bg-[#141414] border-gray-800 text-gray-400 hover:text-white hover:border-gray-700"
                        }`}
                      >
                        {method === "Call" && "📞 Phone Call"}
                        {method === "WhatsApp" && "💬 WhatsApp"}
                        {method === "Email" && "✉️ Email"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* SECTION B: Property Enquiry Details */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2 pb-1 border-b border-[#D9A928]/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D9A928]" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#F5C85B]">
                    2. Property Enquiry Details
                  </h4>
                </div>

                {/* Enquiry Type Selector */}
                <div>
                  <label className="block text-gray-300 font-medium mb-1.5">
                    Enquiry Type <span className="text-[#D9A928]">*</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {[
                      "Buying a Property",
                      "Selling a Property",
                      "Renting a Property",
                      "Commercial Property",
                      "Residential Property",
                      "General Enquiry",
                    ].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => {
                          setEnquiryType(type as EnquiryType);
                          if (errors.enquiryType) setErrors({ ...errors, enquiryType: "" });
                        }}
                        className={`py-1.5 px-2.5 rounded-xl border text-[11px] text-center transition-all cursor-pointer truncate ${
                          enquiryType === type
                            ? "bg-[#D9A928]/20 border-[#D9A928] text-[#F5C85B] font-bold"
                            : "bg-[#141414] border-gray-800 text-gray-400 hover:text-white hover:border-gray-700"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Conditional Fields: Buying / Residential / Commercial */}
                {enquiryType !== "General Enquiry" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {/* Property Type Dropdown */}
                    <div>
                      <label className="block text-gray-300 font-medium mb-1">
                        Property Type
                      </label>
                      <select
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#D9A928] cursor-pointer"
                      >
                        <option value="Apartment / Flat">Apartment / Flat</option>
                        <option value="Independent House">Independent House</option>
                        <option value="Luxury Villa">Luxury Villa</option>
                        <option value="Plot / Land">Plot / Land</option>
                        <option value="Commercial Shop">Commercial Shop</option>
                        <option value="Office Space">Office Space</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    {/* Location / Locality */}
                    <div>
                      <label className="block text-gray-300 font-medium mb-1">
                        {enquiryType === "Selling a Property" ? "Property Location" : "Preferred Location"}{" "}
                        <span className="text-[#D9A928]">*</span>
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-2.5 w-3.5 h-3.5 text-gray-500" />
                        <input
                          type="text"
                          placeholder="e.g. Shastri Nagar, Meerut"
                          value={preferredLocation}
                          onChange={(e) => {
                            setPreferredLocation(e.target.value);
                            if (errors.preferredLocation)
                              setErrors({ ...errors, preferredLocation: "" });
                          }}
                          className={`w-full bg-[#141414] border ${
                            errors.preferredLocation
                              ? "border-red-500"
                              : "border-gray-800 focus:border-[#D9A928]"
                          } rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D9A928] transition-all`}
                        />
                      </div>
                      {errors.preferredLocation && (
                        <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          <span>{errors.preferredLocation}</span>
                        </p>
                      )}
                    </div>

                    {/* Conditional: Budget for Buying */}
                    {(enquiryType === "Buying a Property" ||
                      enquiryType === "Residential Property" ||
                      enquiryType === "Commercial Property") && (
                      <div>
                        <label className="block text-gray-300 font-medium mb-1">
                          Budget Range
                        </label>
                        <select
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#D9A928] cursor-pointer"
                        >
                          <option value="Below ₹25 Lakhs">Below ₹25 Lakhs</option>
                          <option value="₹25–50 Lakhs">₹25–50 Lakhs</option>
                          <option value="₹50–75 Lakhs">₹50–75 Lakhs</option>
                          <option value="₹75 Lakhs–₹1 Crore">₹75 Lakhs–₹1 Crore</option>
                          <option value="₹1 Crore–₹2 Crores">₹1 Crore–₹2 Crores</option>
                          <option value="Above ₹2 Crores">Above ₹2 Crores</option>
                        </select>
                      </div>
                    )}

                    {/* Conditional: Selling Price */}
                    {enquiryType === "Selling a Property" && (
                      <div>
                        <label className="block text-gray-300 font-medium mb-1">
                          Expected Selling Price <span className="text-[#D9A928]">*</span>
                        </label>
                        <div className="relative">
                          <IndianRupee className="absolute left-3 top-2.5 w-3.5 h-3.5 text-gray-500" />
                          <input
                            type="text"
                            placeholder="e.g. ₹85 Lakhs"
                            value={expectedSellingPrice}
                            onChange={(e) => {
                              setExpectedSellingPrice(e.target.value);
                              if (errors.expectedSellingPrice)
                                setErrors({ ...errors, expectedSellingPrice: "" });
                            }}
                            className={`w-full bg-[#141414] border ${
                              errors.expectedSellingPrice
                                ? "border-red-500"
                                : "border-gray-800 focus:border-[#D9A928]"
                            } rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D9A928]`}
                          />
                        </div>
                        {errors.expectedSellingPrice && (
                          <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3 shrink-0" />
                            <span>{errors.expectedSellingPrice}</span>
                          </p>
                        )}
                      </div>
                    )}

                    {/* Conditional: Monthly Rental Budget */}
                    {enquiryType === "Renting a Property" && (
                      <div>
                        <label className="block text-gray-300 font-medium mb-1">
                          Monthly Rental Budget
                        </label>
                        <select
                          value={monthlyRentalBudget}
                          onChange={(e) => setMonthlyRentalBudget(e.target.value)}
                          className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#D9A928] cursor-pointer"
                        >
                          <option value="Below ₹10,000">Below ₹10,000 / month</option>
                          <option value="₹10,000–₹25,000">₹10,000–₹25,000 / month</option>
                          <option value="₹25,000–₹50,000">₹25,000–₹50,000 / month</option>
                          <option value="Above ₹50,000">Above ₹50,000 / month</option>
                        </select>
                      </div>
                    )}

                    {/* BHK Requirement */}
                    {propertyType !== "Plot / Land" &&
                      propertyType !== "Commercial Shop" &&
                      propertyType !== "Office Space" && (
                        <div>
                          <label className="block text-gray-300 font-medium mb-1">
                            Bedrooms / Configuration
                          </label>
                          <select
                            value={bhk}
                            onChange={(e) => setBhk(e.target.value)}
                            className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#D9A928] cursor-pointer"
                          >
                            <option value="1 BHK">1 BHK</option>
                            <option value="2 BHK">2 BHK</option>
                            <option value="3 BHK">3 BHK</option>
                            <option value="4 BHK">4 BHK</option>
                            <option value="5+ BHK">5+ BHK</option>
                            <option value="Studio">Studio</option>
                            <option value="Any">Any Configuration</option>
                          </select>
                        </div>
                      )}

                    {/* Property Size / Area */}
                    <div>
                      <label className="block text-gray-300 font-medium mb-1">
                        {enquiryType === "Selling a Property" ? "Property Area" : "Preferred Size"}{" "}
                        <span className="text-gray-500">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 1,800 Sq. Ft. or 150 Sq. Yards"
                        value={enquiryType === "Selling a Property" ? propertyArea : propertySize}
                        onChange={(e) => {
                          if (enquiryType === "Selling a Property") {
                            setPropertyArea(e.target.value);
                          } else {
                            setPropertySize(e.target.value);
                          }
                        }}
                        className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D9A928]"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* SECTION C: Message & Schedule */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2 pb-1 border-b border-[#D9A928]/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D9A928]" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#F5C85B]">
                    3. Message & Schedule Visit
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Preferred Date for Site Visit */}
                  <div>
                    <label className="block text-gray-300 font-medium mb-1 flex items-center justify-between">
                      <span>Preferred Date for Site Visit</span>
                      <span className="text-gray-500 text-[10px]">(Optional)</span>
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-2.5 w-3.5 h-3.5 text-gray-500" />
                      <input
                        type="date"
                        min={minVisitDate}
                        value={siteVisitDate}
                        onChange={(e) => setSiteVisitDate(e.target.value)}
                        className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#D9A928]"
                      />
                    </div>
                  </div>

                  {/* Preferred Time to Contact */}
                  <div>
                    <label className="block text-gray-300 font-medium mb-1 flex items-center justify-between">
                      <span>Best Time to Contact</span>
                      <span className="text-gray-500 text-[10px]">(Optional)</span>
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-2.5 w-3.5 h-3.5 text-gray-500" />
                      <select
                        value={preferredContactTime}
                        onChange={(e) =>
                          setPreferredContactTime(
                            e.target.value as "Morning" | "Afternoon" | "Evening" | "Anytime"
                          )
                        }
                        className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#D9A928] cursor-pointer"
                      >
                        <option value="Anytime">Anytime</option>
                        <option value="Morning">Morning (9 AM – 12 PM)</option>
                        <option value="Afternoon">Afternoon (12 PM – 4 PM)</option>
                        <option value="Evening">Evening (4 PM – 8 PM)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Subject (Optional) */}
                <div>
                  <label className="block text-gray-300 font-medium mb-1">
                    Subject <span className="text-gray-500">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Enquiry about payment plans or immediate possession"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D9A928]"
                  />
                </div>

                {/* Message / Requirements */}
                <div>
                  <label className="block text-gray-300 font-medium mb-1">
                    Message / Specific Requirements <span className="text-[#D9A928]">*</span>
                  </label>
                  <div className="relative">
                    <textarea
                      rows={3}
                      placeholder="Please share any specific requirements, questions about price negotiation, loan assistance, or site visit scheduling..."
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors({ ...errors, message: "" });
                      }}
                      className={`w-full bg-[#141414] border ${
                        errors.message ? "border-red-500" : "border-gray-800 focus:border-[#D9A928]"
                      } rounded-xl p-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D9A928] transition-all`}
                    />
                  </div>
                  {errors.message && (
                    <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* SECTION D: Consent & Submit */}
              <div className="space-y-3 pt-2 border-t border-gray-900">
                <label className="flex items-start gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => {
                      setConsent(e.target.checked);
                      if (errors.consent) setErrors({ ...errors, consent: "" });
                    }}
                    className="mt-0.5 w-4 h-4 rounded bg-[#141414] border-gray-700 text-[#D9A928] focus:ring-[#D9A928] accent-[#D9A928] cursor-pointer"
                  />
                  <span className="text-[11px] text-gray-300 leading-tight">
                    I agree to be contacted by HG Square Realtors regarding my property enquiry via phone, WhatsApp, or email.
                  </span>
                </label>
                {errors.consent && (
                  <p className="text-[11px] text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    <span>{errors.consent}</span>
                  </p>
                )}

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full relative group overflow-hidden py-3 px-6 rounded-xl text-xs font-bold uppercase tracking-wider text-[#050505] transition-all duration-300 shadow-lg shadow-[#D9A928]/25 hover:shadow-xl hover:shadow-[#D9A928]/40 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:pointer-events-none cursor-pointer flex items-center justify-center gap-2"
                    style={{
                      background:
                        "linear-gradient(135deg, #F5C85B 0%, #D9A928 65%, #BF8C17 100%)",
                    }}
                  >
                    {loading ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin text-[#050505]" />
                        <span>Submitting Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5 text-[#050505]" />
                        <span>Submit Enquiry</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
