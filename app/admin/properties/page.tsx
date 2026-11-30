import AdminPropertyTable from "@/components/AdminPropertyTable";
import { getAllProperties } from "@/lib/properties";

export const metadata = {
  title: "Property Inventory Management | HG Square Admin",
};

export default async function AdminPropertiesListPage() {
  const properties = await getAllProperties();

  return (
    <div className="p-6 sm:p-8 space-y-6 max-w-7xl">
      <div className="pb-4 border-b border-[#D9A928]/20">
        <span className="text-xs uppercase tracking-wider text-[#F5C85B] font-semibold">
          Inventory Control
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
          Property Management Table
        </h1>
        <p className="text-xs text-[#B8B8B8] mt-1">
          Search, filter, edit, delete, and control publication status of properties across Moradabad, Noida, Hapur, Delhi, and prime NCR locations.
        </p>
      </div>

      <AdminPropertyTable initialProperties={properties} />
    </div>
  );
}
