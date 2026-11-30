import AdminEnquiryTable from "@/components/AdminEnquiryTable";
import { getAllEnquiries, getEnquiryStats } from "@/lib/enquiries";
import {
  Inbox,
  Sparkles,
  PhoneCall,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";

export const metadata = {
  title: "Client Enquiries & Leads | HG Square Admin",
};

export default async function AdminEnquiriesPage() {
  const enquiries = await getAllEnquiries();
  const stats = await getEnquiryStats();

  const statCards = [
    {
      title: "Total Enquiries",
      value: stats.total,
      icon: Inbox,
      color: "text-[#F5C85B]",
      borderColor: "border-[#D9A928]/35",
      bgGradient: "from-[#D9A928]/15 to-transparent",
    },
    {
      title: "New Leads",
      value: stats.newCount,
      icon: Sparkles,
      color: "text-amber-400",
      borderColor: "border-amber-500/35",
      bgGradient: "from-amber-500/15 to-transparent",
    },
    {
      title: "Follow-up",
      value: stats.followUpCount || 0,
      icon: TrendingUp,
      color: "text-purple-400",
      borderColor: "border-purple-500/35",
      bgGradient: "from-purple-500/15 to-transparent",
    },
    {
      title: "Contacted",
      value: stats.contactedCount,
      icon: PhoneCall,
      color: "text-blue-400",
      borderColor: "border-blue-500/35",
      bgGradient: "from-blue-500/15 to-transparent",
    },
    {
      title: "Converted",
      value: stats.convertedCount,
      icon: CheckCircle2,
      color: "text-emerald-400",
      borderColor: "border-emerald-500/35",
      bgGradient: "from-emerald-500/15 to-transparent",
    },
  ];

  return (
    <div className="p-6 sm:p-8 space-y-8 max-w-7xl">
      {/* Header */}
      <div className="pb-4 border-b border-[#D9A928]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-wider text-[#F5C85B] font-semibold">
            Lead Management
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Client Inquiries & Property Leads
          </h1>
          <p className="text-xs text-[#B8B8B8] mt-1">
            Track, contact, update status, and manage client submissions from Meerut and NCR buyers and sellers.
          </p>
        </div>
      </div>

      {/* Stats Counter Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className={`p-5 rounded-2xl bg-[#0B0B0B] border ${card.borderColor} shadow-xl relative overflow-hidden flex flex-col justify-between`}
            >
              <div
                className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${card.bgGradient} rounded-bl-full pointer-events-none`}
              />
              <div className="flex items-center justify-between mb-2 relative z-10">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  {card.title}
                </span>
                <Icon className={`w-4 h-4 ${card.color}`} />
              </div>
              <div className="text-3xl font-extrabold text-white relative z-10">
                {card.value}
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Enquiries Management Table */}
      <AdminEnquiryTable initialEnquiries={enquiries} />
    </div>
  );
}
