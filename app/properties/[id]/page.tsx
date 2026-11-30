import { notFound } from "next/navigation";
import { getPropertyById, getAllProperties } from "@/lib/properties";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyDetails from "@/components/PropertyDetails";
import type { Metadata } from "next";

export const instant = false;

export async function generateStaticParams() {
  const properties = await getAllProperties();
  return properties.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const property = await getPropertyById(id);

  if (!property) {
    return {
      title: "Property Not Found | HG Square Realtors",
    };
  }

  return {
    title: `${property.title} - ${property.locality}, ${property.city} | HG Square Realtors`,
    description: property.description.slice(0, 160),
  };
}

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = await getPropertyById(id);

  if (!property) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-white">
      <Navbar />
      <main className="flex-1 py-10">
        <PropertyDetails property={property} />
      </main>
      <Footer />
    </div>
  );
}
