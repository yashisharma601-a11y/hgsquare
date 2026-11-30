"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Phone,
  MessageCircle,
  Mail,
  User,
  MapPin,
  Building,
  IndianRupee,
  Home,
  Layers,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";
import { EnquiryType, ContactMethod } from "@/lib/types";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Form Fields State
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Meerut");
  const [contactMethod, setContactMethod] = useState<ContactMethod>("Phone Call");

  const [enquiryType, setEnquiryType] = useState<EnquiryType>("Buying a Property");
  const [propertyType, setPropertyType] = useState("Independent House");
  const [preferredLocation, setPreferredLocation] = useState("Shastri Nagar");
  const [customLocation, setCustomLocation] = useState("");
  const [budget, setBudget] = useState("₹80 Lakhs–1 Crore");
  const [propertySize, setPropertySize] = useState("");

  // Selling fields
  const [expectedSellingPrice, setExpectedSellingPrice] = useState("");
  const [propertyArea, setPropertyArea] = useState("");
  const [additionalDescription, setAdditionalDescription] = useState("");

  // Renting fields
  const [monthlyRentalBudget, setMonthlyRentalBudget] = useState("₹20,000–35,000");

  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(true);

  // Honeypot field for anti-spam
  const [honeypot, setHoneypot] = useState("");

  const isBuyingCategory =
    enquiryType === "Buying a Property" ||
    enquiryType === "Residential Property" ||
    enquiryType === "Commercial Property" ||
    enquiryType === "Property Investment";

  const isSellingCategory = enquiryType === "Selling a Property";
  const isRentingCategory = enquiryType === "Renting a Property";
  const isGeneralCategory = enquiryType === "General Enquiry";

  // Validate form client-side
  const validateForm = () => {
    const errs: Record<string, string> = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      errs.fullName = "Please enter your full name (minimum 2 letters).";
    }

    const cleanPhone = mobile.replace(/[\s\-\(\)]/g, "");
    if (!cleanPhone || cleanPhone.length < 10) {
      errs.mobile = "Please provide a valid 10-digit mobile number.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      errs.email = "Please provide a valid email address.";
    }

    if (!city.trim()) {
      errs.city = "City is required.";
    }

    if (preferredLocation === "Other" && !customLocation.trim()) {
      errs.customLocation = "Please specify your preferred location.";
    }

    if (isSellingCategory) {
      if (!expectedSellingPrice.trim()) {
        errs.expectedSellingPrice = "Please enter expected selling price.";
      }
      if (!propertyArea.trim()) {
        errs.propertyArea = "Please enter property area (e.g. 1500 Sq. Ft.).";
      }
    }

    if (!message.trim() || message.trim().length < 5) {
      errs.message = "Please write a brief description of your requirements (at least 5 characters).";
    }

    if (!consent) {
      errs.consent = "You must give consent to be contacted regarding your enquiry.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const payload = {
        website_url: honeypot, // honeypot
        fullName,
        mobile,
        email,
        city,
        contactMethod,
        enquiryType,
        propertyType: !isGeneralCategory ? propertyType : undefined,
        preferredLocation:
          preferredLocation === "Other" ? customLocation : preferredLocation,
        customLocation: preferredLocation === "Other" ? customLocation : undefined,
        budget: isBuyingCategory ? budget : undefined,
        propertySize: isBuyingCategory ? propertySize : undefined,
        expectedSellingPrice: isSellingCategory ? expectedSellingPrice : undefined,
        propertyArea: isSellingCategory ? propertyArea : undefined,
        additionalDescription: isSellingCategory ? additionalDescription : undefined,
        monthlyRentalBudget: isRentingCategory ? monthlyRentalBudget : undefined,
        message,
        consent,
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
      setServerError("A network error occurred. Please check your connection and retry.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetForm = () => {
    setSuccess(false);
    setFullName("");
    setMobile("");
    setEmail("");
    setMessage("");
    setErrors({});
  };

  return (
    <div className="bg-[#0B0B0B] border border-[#D9A928]/35 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
      {/* Decorative ambient lighting */}
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-[#D9A928]/10 via-transparent to-transparent pointer-events-none" />

      {/* Success View */}
      {success ? (
        <div className="py-12 px-4 text-center space-y-6 animate-fade-in relative z-10">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#141414] border-2 border-[#D9A928] flex items-center justify-center text-[#F5C85B] mx-auto shadow-xl shadow-[#D9A928]/20">
            <CheckCircle2 className="w-10 h-10 text-[#F5C85B]" />
          </div>

          <div className="max-w-md mx-auto space-y-2">
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Thank You for Contacting HG Square Realtors!
            </h3>
            <p className="text-sm text-[#B8B8B8] leading-relaxed">
              Our team has received your enquiry and our senior real estate advisor will get in touch with you soon via your preferred contact method.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#121212] border border-[#D9A928]/20 max-w-sm mx-auto text-left text-xs space-y-1.5 text-gray-300">
            <div className="flex justify-between">
              <span className="text-gray-400">Enquiry ID:</span>
              <strong className="text-white">Active in Queue</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Representative:</span>
              <span className="text-[#F5C85B]">Meerut Property Desk</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Preferred Method:</span>
              <span className="text-white">{contactMethod}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-[#050505] shadow-lg shadow-[#D9A928]/25 hover:shadow-xl transition-all"
              style={{
                background:
                  "linear-gradient(135deg, #F5C85B 0%, #D9A928 65%, #BF8C17 100%)",
              }}
            >
              <span>Back to Home</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={handleResetForm}
              className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-semibold uppercase text-gray-300 bg-[#141414] border border-gray-800 hover:bg-gray-800 transition-colors"
            >
              Submit Another Enquiry
            </button>
          </div>
        </div>
      ) : (
        /* Form View */
        <form onSubmit={handleSubmit} className="space-y-6 relative z-10" noValidate>
          {/* Form Header */}
          <div className="border-b border-[#D9A928]/20 pb-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F5C85B] block mb-1">
              Direct Enquiry Portal
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Connect With Our Advisory Desk
            </h3>
            <p className="text-xs text-[#B8B8B8] mt-1">
              Please share your preferences. Our Meerut advisory desk will tailor the best solutions for you.
            </p>
          </div>

          {/* Server Error Message */}
          {serverError && (
            <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/40 text-xs text-red-400 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{serverError}</span>
            </div>
          )}

          {/* Hidden Honeypot for Anti-Spam */}
          <input
            type="text"
            name="website_url"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            style={{ display: "none" }}
            tabIndex={-1}
            autoComplete="off"
          />

          {/* Section A: Personal Information */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-300 flex items-center gap-2">
              <User className="w-3.5 h-3.5 text-[#D9A928]" />
              <span>1. Personal Information</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Full Name */}
              <div>
                <label className="text-xs font-semibold text-gray-300 block mb-1">
                  Full Name <span className="text-[#D9A928]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors({ ...errors, fullName: "" });
                  }}
                  placeholder="e.g. Vikram Sharma"
                  className={`w-full bg-[#141414] border rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none transition-colors ${
                    errors.fullName
                      ? "border-red-500 ring-1 ring-red-500/50"
                      : "border-gray-800 focus:border-[#D9A928]"
                  }`}
                />
                {errors.fullName && (
                  <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              {/* Mobile Number */}
              <div>
                <label className="text-xs font-semibold text-gray-300 block mb-1">
                  Mobile Number <span className="text-[#D9A928]">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => {
                    setMobile(e.target.value);
                    if (errors.mobile) setErrors({ ...errors, mobile: "" });
                  }}
                  placeholder="+91 98765 43210"
                  className={`w-full bg-[#141414] border rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none transition-colors ${
                    errors.mobile
                      ? "border-red-500 ring-1 ring-red-500/50"
                      : "border-gray-800 focus:border-[#D9A928]"
                  }`}
                />
                {errors.mobile && (
                  <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    <span>{errors.mobile}</span>
                  </p>
                )}
              </div>

              {/* Email Address */}
              <div>
                <label className="text-xs font-semibold text-gray-300 block mb-1">
                  Email Address <span className="text-[#D9A928]">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({ ...errors, email: "" });
                  }}
                  placeholder="vikram@example.com"
                  className={`w-full bg-[#141414] border rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none transition-colors ${
                    errors.email
                      ? "border-red-500 ring-1 ring-red-500/50"
                      : "border-gray-800 focus:border-[#D9A928]"
                  }`}
                />
                {errors.email && (
                  <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              {/* City */}
              <div>
                <label className="text-xs font-semibold text-gray-300 block mb-1">
                  City <span className="text-[#D9A928]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    if (errors.city) setErrors({ ...errors, city: "" });
                  }}
                  placeholder="Meerut"
                  className={`w-full bg-[#141414] border rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none transition-colors ${
                    errors.city
                      ? "border-red-500 ring-1 ring-red-500/50"
                      : "border-gray-800 focus:border-[#D9A928]"
                  }`}
                />
                {errors.city && (
                  <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    <span>{errors.city}</span>
                  </p>
                )}
              </div>

              {/* Preferred Contact Method */}
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-gray-300 block mb-1.5">
                  Preferred Contact Method
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {(["Phone Call", "WhatsApp", "Email"] as ContactMethod[]).map((method) => {
                    const isSelected = contactMethod === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setContactMethod(method)}
                        className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl border text-xs font-medium transition-all ${
                          isSelected
                            ? "bg-[#D9A928]/20 border-[#F5C85B] text-white"
                            : "bg-[#141414] border-gray-800 text-gray-400 hover:text-white"
                        }`}
                      >
                        {method === "Phone Call" && <Phone className="w-3.5 h-3.5 text-[#D9A928]" />}
                        {method === "WhatsApp" && <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />}
                        {method === "Email" && <Mail className="w-3.5 h-3.5 text-[#F5C85B]" />}
                        <span>{method}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Section B: Property Enquiry Information */}
          <div className="space-y-4 pt-2 border-t border-[#D9A928]/15">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-300 flex items-center gap-2">
              <Building className="w-3.5 h-3.5 text-[#D9A928]" />
              <span>2. Property Enquiry Information</span>
            </h4>

            {/* I Am Interested In */}
            <div>
              <label className="text-xs font-semibold text-gray-300 block mb-1">
                I Am Interested In <span className="text-[#D9A928]">*</span>
              </label>
              <select
                value={enquiryType}
                onChange={(e) => setEnquiryType(e.target.value as EnquiryType)}
                className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none cursor-pointer"
              >
                <option value="Buying a Property">Buying a Property</option>
                <option value="Selling a Property">Selling a Property</option>
                <option value="Renting a Property">Renting a Property</option>
                <option value="Residential Property">Residential Property</option>
                <option value="Commercial Property">Commercial Property</option>
                <option value="Property Investment">Property Investment</option>
                <option value="General Enquiry">General Enquiry</option>
              </select>
            </div>

            {/* Conditional Fields: Buying / Investment / Residential / Commercial */}
            {isBuyingCategory && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in p-4 rounded-2xl bg-[#121212]/70 border border-[#D9A928]/20">
                {/* Property Type */}
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1">
                    Property Type
                  </label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full bg-[#181818] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
                  >
                    <option value="Apartment / Flat">Apartment / Flat</option>
                    <option value="Independent House">Independent House</option>
                    <option value="Villa">Villa</option>
                    <option value="Residential Plot">Residential Plot</option>
                    <option value="Commercial Shop">Commercial Shop</option>
                    <option value="Office Space">Office Space</option>
                    <option value="Commercial Land">Commercial Land</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Preferred Location */}
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1">
                    Preferred Location
                  </label>
                  <select
                    value={preferredLocation}
                    onChange={(e) => setPreferredLocation(e.target.value)}
                    className="w-full bg-[#181818] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
                  >
                    <option value="Meerut">Meerut (Any prime area)</option>
                    <option value="Shastri Nagar">Shastri Nagar</option>
                    <option value="Ganga Nagar">Ganga Nagar</option>
                    <option value="Modipuram">Modipuram</option>
                    <option value="Pallavpuram">Pallavpuram</option>
                    <option value="Kanker Khera">Kanker Khera</option>
                    <option value="Other">Other (Specify below)</option>
                  </select>
                </div>

                {/* Custom Location if Other */}
                {preferredLocation === "Other" && (
                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold text-gray-300 block mb-1">
                      Specify Location Name <span className="text-[#D9A928]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={customLocation}
                      onChange={(e) => setCustomLocation(e.target.value)}
                      placeholder="e.g. Delhi Road, Meerut / Roorkee Bypass"
                      className={`w-full bg-[#181818] border rounded-xl px-3 py-2 text-xs text-white focus:outline-none ${
                        errors.customLocation
                          ? "border-red-500"
                          : "border-gray-800 focus:border-[#D9A928]"
                      }`}
                    />
                    {errors.customLocation && (
                      <p className="text-[11px] text-red-400 mt-1">{errors.customLocation}</p>
                    )}
                  </div>
                )}

                {/* Budget Range */}
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1">
                    Budget Range
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full bg-[#181818] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
                  >
                    <option value="Below ₹20 Lakhs">Below ₹20 Lakhs</option>
                    <option value="₹20–40 Lakhs">₹20–40 Lakhs</option>
                    <option value="₹40–60 Lakhs">₹40–60 Lakhs</option>
                    <option value="₹60–80 Lakhs">₹60–80 Lakhs</option>
                    <option value="₹80 Lakhs–1 Crore">₹80 Lakhs–1 Crore</option>
                    <option value="₹1–2 Crore">₹1–2 Crore</option>
                    <option value="Above ₹2 Crore">Above ₹2 Crore</option>
                    <option value="Not Decided">Not Decided</option>
                  </select>
                </div>

                {/* Preferred Property Size */}
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1">
                    Preferred Size <span className="text-gray-500 font-normal">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={propertySize}
                    onChange={(e) => setPropertySize(e.target.value)}
                    placeholder="e.g. 1500 Sq. Ft. / 3 BHK"
                    className="w-full bg-[#181818] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Conditional Fields: Selling a Property */}
            {isSellingCategory && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in p-4 rounded-2xl bg-[#121212]/70 border border-[#D9A928]/20">
                {/* Property Type */}
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1">
                    Property Type To Sell
                  </label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full bg-[#181818] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
                  >
                    <option value="Apartment / Flat">Apartment / Flat</option>
                    <option value="Independent House">Independent House</option>
                    <option value="Villa">Villa</option>
                    <option value="Residential Plot">Residential Plot</option>
                    <option value="Commercial Shop">Commercial Shop</option>
                    <option value="Office Space">Office Space</option>
                    <option value="Commercial Land">Commercial Land</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Property Location */}
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1">
                    Property Location (Meerut Area)
                  </label>
                  <select
                    value={preferredLocation}
                    onChange={(e) => setPreferredLocation(e.target.value)}
                    className="w-full bg-[#181818] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
                  >
                    <option value="Shastri Nagar">Shastri Nagar</option>
                    <option value="Ganga Nagar">Ganga Nagar</option>
                    <option value="Modipuram">Modipuram</option>
                    <option value="Pallavpuram">Pallavpuram</option>
                    <option value="Kanker Khera">Kanker Khera</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Custom Location if Other */}
                {preferredLocation === "Other" && (
                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold text-gray-300 block mb-1">
                      Specify Location Name <span className="text-[#D9A928]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={customLocation}
                      onChange={(e) => setCustomLocation(e.target.value)}
                      placeholder="e.g. Saket, Meerut"
                      className={`w-full bg-[#181818] border rounded-xl px-3 py-2 text-xs text-white focus:outline-none ${
                        errors.customLocation
                          ? "border-red-500"
                          : "border-gray-800 focus:border-[#D9A928]"
                      }`}
                    />
                  </div>
                )}

                {/* Expected Selling Price */}
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1">
                    Expected Selling Price <span className="text-[#D9A928]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={expectedSellingPrice}
                    onChange={(e) => {
                      setExpectedSellingPrice(e.target.value);
                      if (errors.expectedSellingPrice) {
                        setErrors({ ...errors, expectedSellingPrice: "" });
                      }
                    }}
                    placeholder="e.g. ₹85 Lakhs"
                    className={`w-full bg-[#181818] border rounded-xl px-3 py-2 text-xs text-white focus:outline-none ${
                      errors.expectedSellingPrice
                        ? "border-red-500"
                        : "border-gray-800 focus:border-[#D9A928]"
                    }`}
                  />
                  {errors.expectedSellingPrice && (
                    <p className="text-[11px] text-red-400 mt-1">{errors.expectedSellingPrice}</p>
                  )}
                </div>

                {/* Property Area */}
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1">
                    Property Area <span className="text-[#D9A928]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={propertyArea}
                    onChange={(e) => {
                      setPropertyArea(e.target.value);
                      if (errors.propertyArea) setErrors({ ...errors, propertyArea: "" });
                    }}
                    placeholder="e.g. 150 Sq. Yards / 1,800 Sq. Ft."
                    className={`w-full bg-[#181818] border rounded-xl px-3 py-2 text-xs text-white focus:outline-none ${
                      errors.propertyArea
                        ? "border-red-500"
                        : "border-gray-800 focus:border-[#D9A928]"
                    }`}
                  />
                  {errors.propertyArea && (
                    <p className="text-[11px] text-red-400 mt-1">{errors.propertyArea}</p>
                  )}
                </div>

                {/* Additional Description */}
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-gray-300 block mb-1">
                    Property Highlights / Specs <span className="text-gray-500 font-normal">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={additionalDescription}
                    onChange={(e) => setAdditionalDescription(e.target.value)}
                    placeholder="e.g. 3 BHK semi-furnished, 2 balconies, covered parking"
                    className="w-full bg-[#181818] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Conditional Fields: Renting a Property */}
            {isRentingCategory && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in p-4 rounded-2xl bg-[#121212]/70 border border-[#D9A928]/20">
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1">
                    Property Type
                  </label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full bg-[#181818] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
                  >
                    <option value="Apartment / Flat">Apartment / Flat</option>
                    <option value="Independent House">Independent House</option>
                    <option value="Villa">Villa</option>
                    <option value="Commercial Shop">Commercial Shop</option>
                    <option value="Office Space">Office Space</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1">
                    Preferred Location
                  </label>
                  <select
                    value={preferredLocation}
                    onChange={(e) => setPreferredLocation(e.target.value)}
                    className="w-full bg-[#181818] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
                  >
                    <option value="Shastri Nagar">Shastri Nagar</option>
                    <option value="Ganga Nagar">Ganga Nagar</option>
                    <option value="Modipuram">Modipuram</option>
                    <option value="Pallavpuram">Pallavpuram</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1">
                    Monthly Rental Budget
                  </label>
                  <select
                    value={monthlyRentalBudget}
                    onChange={(e) => setMonthlyRentalBudget(e.target.value)}
                    className="w-full bg-[#181818] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
                  >
                    <option value="Below ₹15,000">Below ₹15,000</option>
                    <option value="₹15,000–25,000">₹15,000–25,000</option>
                    <option value="₹25,000–40,000">₹25,000–40,000</option>
                    <option value="₹40,000–60,000">₹40,000–60,000</option>
                    <option value="Above ₹60,000">Above ₹60,000</option>
                  </select>
                </div>
              </div>
            )}

            {/* Message / Additional Requirements */}
            <div>
              <label className="text-xs font-semibold text-gray-300 block mb-1">
                Message / Additional Requirements <span className="text-[#D9A928]">*</span>
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors({ ...errors, message: "" });
                }}
                placeholder="Share your specific expectations, timeline, preferred amenities, or questions for our advisors..."
                className={`w-full bg-[#141414] border rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none transition-colors ${
                  errors.message
                    ? "border-red-500 ring-1 ring-red-500/50"
                    : "border-gray-800 focus:border-[#D9A928]"
                }`}
              />
              {errors.message && (
                <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            {/* Consent Checkbox */}
            <div className="pt-1">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => {
                    setConsent(e.target.checked);
                    if (errors.consent) setErrors({ ...errors, consent: "" });
                  }}
                  className="mt-0.5 rounded border-gray-700 bg-[#141414] text-[#D9A928] focus:ring-[#D9A928] focus:ring-offset-black cursor-pointer"
                />
                <span className="text-xs text-[#B8B8B8] select-none leading-snug">
                  I agree to be contacted by <strong className="text-white">HG Square Realtors</strong> regarding my enquiry via Phone Call, WhatsApp, or Email.
                </span>
              </label>
              {errors.consent && (
                <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.consent}</span>
                </p>
              )}
            </div>
          </div>

          {/* Golden Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl text-sm font-bold uppercase tracking-wider text-[#050505] transition-all duration-300 shadow-xl shadow-[#D9A928]/25 hover:shadow-2xl hover:shadow-[#D9A928]/45 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:pointer-events-none"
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
                  <Send className="w-4 h-4 text-[#050505]" />
                  <span>Submit Enquiry</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
