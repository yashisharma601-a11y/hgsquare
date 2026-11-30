import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyGrid from "@/components/PropertyGrid";
import { getAllProperties } from "@/lib/properties";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Discover Properties That Match Your Lifestyle | HG Square Realtors",
  description:
    "Explore carefully selected residential and commercial property opportunities across prime locations with HG Square Realtors.",
};

export default async function PropertiesListPage() {
  const properties = await getAllProperties({ onlyPublished: true });

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-white">
      <Navbar />
      <main className="flex-1">
        <PropertyGrid initialProperties={properties} />
      </main>
      <Footer />
    </div>
  );
}
