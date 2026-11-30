import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyGrid from "@/components/PropertyGrid";
import { getAllProperties } from "@/lib/properties";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Explore Luxury Properties in Meerut | HG Square Realtors",
  description:
    "Browse verified residential and commercial properties for sale and rent in Meerut, Uttar Pradesh with HG Square Realtors.",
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
