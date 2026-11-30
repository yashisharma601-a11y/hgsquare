import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
  ShieldCheck,
  Building,
} from "lucide-react";

export default function ContactInformation() {
  return (
    <div className="bg-[#0B0B0B] border border-[#D9A928]/35 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden flex flex-col justify-between h-full">
      {/* Background Architectural Accent */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#D9A928]/10 via-transparent to-transparent pointer-events-none" />

      <div className="space-y-6 relative z-10">
        {/* Brand Header */}
        <div>
          <div className="relative h-14 w-44 mb-3">
            <Image
              src="/logo.png"
              alt="HG Square Realtors"
              fill
              className="object-contain object-left"
              sizes="176px"
            />
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#141414] border border-[#D9A928]/30 text-xs font-semibold text-[#F5C85B] uppercase tracking-wider mb-2">
            <span>Property Buying & Selling Platform</span>
          </div>
          <p className="text-xs sm:text-sm text-[#B8B8B8] leading-relaxed">
            Reach out to our luxury real estate specialists in Meerut. Whether you are looking to purchase an elite home, sell an investment property, or discuss prime land parcels, we are dedicated to providing seamless advisory.
          </p>
        </div>

        {/* Contact Info List */}
        <div className="space-y-4 pt-2">
          {/* Phone */}
          <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#121212] border border-[#D9A928]/20 hover:border-[#D9A928]/50 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-[#080808] border border-[#D9A928]/40 flex items-center justify-center text-[#F5C85B] shrink-0">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 block">
                Direct Phone Line
              </span>
              <span className="text-sm font-bold text-white">
                [Phone Number Placeholder]
              </span>
            </div>
          </div>

          {/* WhatsApp */}
          <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#121212] border border-[#D9A928]/20 hover:border-[#D9A928]/50 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-[#080808] border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
              <MessageCircle className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 block">
                WhatsApp Advisory
              </span>
              <span className="text-sm font-bold text-white">
                [WhatsApp Number Placeholder]
              </span>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#121212] border border-[#D9A928]/20 hover:border-[#D9A928]/50 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-[#080808] border border-[#D9A928]/40 flex items-center justify-center text-[#F5C85B] shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 block">
                Email Inquiries
              </span>
              <span className="text-sm font-bold text-white truncate block">
                [Email Address Placeholder]
              </span>
            </div>
          </div>

          {/* Office Address */}
          <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#121212] border border-[#D9A928]/20 hover:border-[#D9A928]/50 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-[#080808] border border-[#D9A928]/40 flex items-center justify-center text-[#F5C85B] shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 block">
                Corporate Office
              </span>
              <span className="text-sm font-medium text-white block">
                [Office Address Placeholder]
              </span>
              <span className="text-xs text-[#B8B8B8]">Meerut, Uttar Pradesh, India</span>
            </div>
          </div>

          {/* Business Hours */}
          <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#121212] border border-[#D9A928]/20 hover:border-[#D9A928]/50 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-[#080808] border border-[#D9A928]/40 flex items-center justify-center text-[#F5C85B] shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 block">
                Business Hours
              </span>
              <span className="text-sm font-medium text-white block">
                Monday – Saturday: 9:30 AM – 7:30 PM
              </span>
              <span className="text-xs text-[#B8B8B8]">Sunday: By Prior Appointment</span>
            </div>
          </div>
        </div>

        {/* Google Maps Card */}
        <div className="p-4 rounded-2xl bg-[#121212] border border-[#D9A928]/25 relative overflow-hidden group">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Building className="w-3.5 h-3.5 text-[#D9A928]" />
              <span>Location Center</span>
            </span>
            <a
              href="https://maps.google.com/?q=Meerut+Uttar+Pradesh"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-[#F5C85B] hover:underline flex items-center gap-1"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <div className="text-xs text-[#B8B8B8] leading-relaxed">
            Headquartered in prime Meerut, serving Shastri Nagar, Modipuram, Ganga Nagar, Pallavpuram, and surrounding NCR growth sectors.
          </div>
        </div>
      </div>

      {/* Social Media Links Footer */}
      <div className="pt-6 mt-6 border-t border-[#D9A928]/20 relative z-10">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-3">
          Follow HG Square Realtors
        </span>
        <div className="flex items-center space-x-3">
          {/* Instagram */}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-xl bg-[#141414] border border-[#D9A928]/30 flex items-center justify-center text-gray-400 hover:text-[#F5C85B] hover:border-[#F5C85B] hover:bg-[#D9A928]/10 transition-all"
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
            className="w-10 h-10 rounded-xl bg-[#141414] border border-[#D9A928]/30 flex items-center justify-center text-gray-400 hover:text-[#F5C85B] hover:border-[#F5C85B] hover:bg-[#D9A928]/10 transition-all"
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
            className="w-10 h-10 rounded-xl bg-[#141414] border border-[#D9A928]/30 flex items-center justify-center text-gray-400 hover:text-[#F5C85B] hover:border-[#F5C85B] hover:bg-[#D9A928]/10 transition-all"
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
            className="w-10 h-10 rounded-xl bg-[#141414] border border-[#D9A928]/30 flex items-center justify-center text-gray-400 hover:text-[#F5C85B] hover:border-[#F5C85B] hover:bg-[#D9A928]/10 transition-all"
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
  );
}
