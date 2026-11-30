import { Sparkles } from "lucide-react";
import ContactInformation from "./ContactInformation";
import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#050505] relative overflow-hidden">
      {/* Decorative Gold Ambient Radial Gradient */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#D9A928]/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D9A928]/40 bg-[#0B0B0B] mb-4 shadow-md shadow-black/60">
            <Sparkles className="w-3.5 h-3.5 text-[#F5C85B]" />
            <span className="text-xs font-semibold tracking-widest text-[#F5C85B] uppercase">
              GET IN TOUCH WITH OUR EXPERTS
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Let&apos;s Find Your{" "}
            <span className="gold-gradient-text inline-block">
              Perfect Property
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#B8B8B8] leading-relaxed">
            Have questions about buying or selling property? Our real estate team is here to help you make the right decision.
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Contact Information (approx 5 cols) */}
          <div className="lg:col-span-5 flex flex-col">
            <ContactInformation />
          </div>

          {/* Right Column: Contact Enquiry Form (approx 7 cols) */}
          <div className="lg:col-span-7 flex flex-col">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
