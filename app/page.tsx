import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import PropertyGrid from "@/components/PropertyGrid";
import Footer from "@/components/Footer";
import { getAllProperties } from "@/lib/properties";

export default async function Home() {
  const publishedProperties = await getAllProperties({ onlyPublished: true });

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-white">
      {/* 1. Navbar */}
      <Navbar />

      {/* 2. Main Content */}
      <main className="flex-1">
        {/* Hero Section with Search Bar */}
        <Hero />

        {/* About HG Square Realtors Section */}
        <AboutSection />

        {/* Explore Properties in Meerut Section */}
        <PropertyGrid initialProperties={publishedProperties} />
      </main>

      {/* 3. Footer */}
      <Footer />
    </div>
  );
}
