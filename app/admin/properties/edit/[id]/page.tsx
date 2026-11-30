import { notFound } from "next/navigation";
import AdminPropertyForm from "@/components/AdminPropertyForm";
import { getPropertyById, getAllProperties } from "@/lib/properties";

export const instant = false;

export async function generateStaticParams() {
  const properties = await getAllProperties();
  return properties.map((p) => ({ id: p.id }));
}

export const metadata = {
  title: "Edit Property Listing | HG Square Admin",
};

export default async function AdminEditPropertyPage({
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
    <div className="p-6 sm:p-8 max-w-5xl">
      <AdminPropertyForm initialData={property} isEditing={true} />
    </div>
  );
}
