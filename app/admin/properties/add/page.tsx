import AdminPropertyForm from "@/components/AdminPropertyForm";

export const metadata = {
  title: "Add New Property | HG Square Admin",
};

export default function AdminAddPropertyPage() {
  return (
    <div className="p-6 sm:p-8 max-w-5xl">
      <AdminPropertyForm />
    </div>
  );
}
