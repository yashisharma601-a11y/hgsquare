"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import {
  X,
  Phone,
  User,
  Mail,
  Building,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Sparkles,
  Send,
  Trash2,
} from "lucide-react";
import { Property, EnquiryType } from "@/lib/types";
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

  // Form State matching the design
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [interestedIn, setInterestedIn] = useState<string>("Buying Property");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const modalRef = useRef<HTMLDivElement>(null);

  // Mount check for client portal
  useEffect(() => {
    setMounted(true);
  }, []);

  // Sync selectedProperty from props
  useEffect(() => {
    if (controlledProperty !== undefined) {
      setSelectedProperty(controlledProperty);
    }
  }, [controlledProperty]);

  // Unified isOpen & handleClose
  const isOpen = controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen;

  const handleClose = () => {
    if (controlledOnClose) {
      controlledOnClose();
    }
    setInternalIsOpen(false);
  };

  // Global event listener for custom events from anywhere in the app
  useEffect(() => {
    const handleOpenEvent = (e: Event) => {
      const customEvent = e as CustomEvent<{
        property?: Property;
        source?: string;
        enquiryType?: string;
      }>;
      if (customEvent.detail?.property) {
        setSelectedProperty(customEvent.detail.property);
        setSource(customEvent.detail.source || "property_card");
      } else {
        setSource(customEvent.detail?.source || "navbar_contact");
      }
      if (customEvent.detail?.enquiryType) {
        const t = customEvent.detail.enquiryType;
        if (t.includes("Sell")) setInterestedIn("Selling Property");
        else if (t.includes("Rent")) setInterestedIn("Renting Property");
        else if (t.includes("General")) setInterestedIn("General Enquiry");
        else setInterestedIn("Buying Property");
      }
      setInternalIsOpen(true);
    };

    window.addEventListener("open-contact-popup", handleOpenEvent);
    return () => {
      window.removeEventListener("open-contact-popup", handleOpenEvent);
    };
  }, []);

  // Lock body scroll and handle Escape key while modal is open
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

    if (email.trim().length > 0) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        errs.email = "Please enter a valid email address.";
      }
    }

    return errs;
  };

  // Submission handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    // Map interestedIn to EnquiryType
    let mappedEnquiryType: EnquiryType = "Buying a Property";
    if (interestedIn === "Selling Property") mappedEnquiryType = "Selling a Property";
    else if (interestedIn === "Renting Property") mappedEnquiryType = "Renting a Property";
    else if (interestedIn === "General Enquiry") mappedEnquiryType = "General Enquiry";

    try {
      const payload = {
        fullName: fullName.trim(),
        mobile: mobile.trim(),
        email: email.trim(),
        enquiryType: mappedEnquiryType,
        message: message.trim() || `Customer interested in ${interestedIn}.`,
        propertyId: selectedProperty?.id,
        propertyTitle: selectedProperty?.title,
        propertyType: selectedProperty?.propertyType,
        source: source || "navbar_contact",
        consent: true,
      };

      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit enquiry. Please try again.");
      }

      setSuccess(true);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setServerError(err.message);
      } else {
        setServerError("Something went wrong. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResetAndClose = () => {
    setSuccess(false);
    setFullName("");
    setMobile("");
    setEmail("");
    setInterestedIn("Buying Property");
    setMessage("");
    setErrors({});
    setServerError("");
    handleClose();
  };

  const clearSelectedProperty = () => {
    setSelectedProperty(null);
    setSource("navbar_contact");
  };

  const modalContent = (
    <div
      className="fixed inset-0 z-[99999] overflow-y-auto bg-black/85 backdrop-blur-md p-4 text-center transition-all duration-300"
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
      {/* Centering wrapper that never pushes content into negative coordinates */}
      <div className="min-h-full flex items-center justify-center py-6 sm:py-8">
        {/* Modal Dialog Card: strictly 420px to 450px width */}
        <div
          ref={modalRef}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-[450px] bg-[#0B0B0B] border border-[#D9A928]/40 rounded-3xl p-6 sm:p-7 shadow-2xl shadow-black/95 text-left transition-all duration-300 transform scale-100 max-h-[90dvh] overflow-y-auto scrollbar-thin scrollbar-thumb-[#D9A928]/40"
        >
          {/* Subtle gold ambient glow in background */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#D9A928]/15 via-transparent to-transparent pointer-events-none" />

          {/* Close (X) Button */}
          <button
            type="button"
            onClick={handleClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#141414] border border-gray-800 text-gray-400 hover:text-[#F5C85B] hover:border-[#D9A928] transition-colors cursor-pointer"
            aria-label="Close popup"
          >
            <X className="w-4 h-4" />
          </button>

          {success ? (
            /* Success Feedback View */
            <div className="py-6 text-center space-y-4 animate-in fade-in duration-300 relative z-10">
              <div className="w-16 h-16 rounded-full bg-[#141414] border-2 border-[#D9A928] flex items-center justify-center text-[#F5C85B] mx-auto shadow-lg shadow-[#D9A928]/25">
                <CheckCircle2 className="w-9 h-9 text-[#F5C85B]" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  Thank You!
                </h3>
                <p className="text-xs sm:text-sm text-[#B8B8B8] max-w-sm mx-auto leading-relaxed">
                  Your enquiry has been received successfully. Our dedicated real estate consultant will contact you shortly.
                </p>
                {selectedProperty && (
                  <div className="mt-3 p-3 rounded-xl bg-[#141414] border border-[#D9A928]/30 max-w-sm mx-auto text-left">
                    <p className="text-white font-semibold text-xs truncate">{selectedProperty.title}</p>
                    <p className="text-[#F5C85B] font-bold text-xs mt-0.5">{formatPriceINR(selectedProperty.price)}</p>
                  </div>
                )}
              </div>

              <div className="pt-2 max-w-xs mx-auto">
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
            /* Form View */
            <div className="relative z-10 space-y-4">
              {/* Header */}
              <div className="pr-6">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#141414] border border-[#D9A928]/30 text-[10px] font-bold text-[#F5C85B] uppercase tracking-wider mb-1.5">
                  <Sparkles className="w-3 h-3 text-[#D9A928]" />
                  <span>HG Square Realtors</span>
                </div>
                <h3
                  id="contact-popup-heading"
                  className="text-xl sm:text-2xl font-bold text-white tracking-tight"
                >
                  Get In Touch
                </h3>
                <p className="text-xs text-[#B8B8B8] mt-1">
                  Looking to buy, sell, or rent? Share your details and our team will contact you.
                </p>
              </div>

              {/* Property Preview Card if opened from a specific property */}
              {selectedProperty && (
                <div className="p-2.5 rounded-xl bg-[#141414] border border-[#D9A928]/30 flex items-center justify-between gap-2">
                  <div className="min-w-0 flex items-center gap-2">
                    <Building className="w-4 h-4 text-[#D9A928] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white truncate">{selectedProperty.title}</p>
                      <p className="text-[11px] text-[#F5C85B] font-bold">{formatPriceINR(selectedProperty.price)}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={clearSelectedProperty}
                    className="text-gray-400 hover:text-red-400 p-1 transition-colors cursor-pointer"
                    title="Clear property context"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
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
              <form onSubmit={handleSubmit} className="space-y-3.5 text-xs" noValidate>
                {/* 1. Full Name */}
                <div>
                  <label className="block text-gray-300 font-medium mb-1">
                    Full Name <span className="text-[#D9A928]">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 w-3.5 h-3.5 text-gray-500" />
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors({ ...errors, fullName: "" });
                      }}
                      className={`w-full bg-[#141414] border ${
                        errors.fullName ? "border-red-500" : "border-gray-800 focus:border-[#D9A928]"
                      } rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D9A928] transition-all`}
                    />
                  </div>
                  {errors.fullName && (
                    <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* 2. Mobile Number */}
                <div>
                  <label className="block text-gray-300 font-medium mb-1">
                    Mobile Number <span className="text-[#D9A928]">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute left-3 top-2.5 text-xs font-semibold text-gray-400 border-r border-gray-700 pr-1.5 flex items-center gap-1">
                      <Phone className="w-3 h-3 text-[#D9A928]" />
                      <span>+91</span>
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
                      } rounded-xl pl-16 pr-3 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D9A928] transition-all`}
                    />
                  </div>
                  {errors.mobile && (
                    <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.mobile}</span>
                    </p>
                  )}
                </div>

                {/* 3. Email Address (Optional) */}
                <div>
                  <label className="block text-gray-300 font-medium mb-1">
                    Email Address <span className="text-gray-500 text-[11px]">(Optional)</span>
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
                      } rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D9A928] transition-all`}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-[11px] text-red-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* 4. I Am Interested In * */}
                <div>
                  <label className="block text-gray-300 font-medium mb-1">
                    I Am Interested In <span className="text-[#D9A928]">*</span>
                  </label>
                  <select
                    value={interestedIn}
                    onChange={(e) => setInterestedIn(e.target.value)}
                    className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#D9A928] cursor-pointer"
                  >
                    <option value="Buying Property">Buying Property</option>
                    <option value="Selling Property">Selling Property</option>
                    <option value="Renting Property">Renting Property</option>
                    <option value="General Enquiry">General Enquiry</option>
                  </select>
                </div>

                {/* 5. Message (Optional) */}
                <div>
                  <label className="block text-gray-300 font-medium mb-1">
                    Message <span className="text-gray-500 text-[11px]">(Optional)</span>
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Briefly describe your requirements or preferred location..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl p-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D9A928] transition-all resize-none"
                  />
                </div>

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
                        <span>Sending Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5 text-[#050505]" />
                        <span>Send Enquiry</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
