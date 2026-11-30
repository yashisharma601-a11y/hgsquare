import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  FileText,
  BadgePercent,
  KeyRound,
  PlusCircle,
  ArrowRight,
  TrendingUp,
  MapPin,
  Clock,
  Eye,
  Inbox,
} from "lucide-react";
import { getAdminStats, getAllProperties } from "@/lib/properties";
import { getEnquiryStats } from "@/lib/enquiries";
import { formatPriceINR } from "@/lib/format";

export const metadata = {
  title: "Dashboard Overview | HG Square Admin",
};

export default async function AdminDashboardPage() {
  const stats = await getAdminStats();
  const enquiryStats = await getEnquiryStats();
  const recentProperties = await getAllProperties();

  const statCards = [
    {
      title: "Total Properties",
      value: stats.total,
      icon: Building2,
      color: "text-[#F5C85B]",
      borderColor: "border-[#D9A928]/35",
      bgGradient: "from-[#D9A928]/15 to-transparent",
      subtitle: "All inventory listings",
    },
    {
      title: "Published Properties",
      value: stats.published,
      icon: CheckCircle2,
      color: "text-emerald-400",
      borderColor: "border-emerald-500/35",
      bgGradient: "from-emerald-500/15 to-transparent",
      subtitle: "Live on public platform",
    },
    {
      title: "Draft Properties",
      value: stats.draft,
      icon: FileText,
      color: "text-gray-400",
      borderColor: "border-gray-700/50",
      bgGradient: "from-gray-800/20 to-transparent",
      subtitle: "Hidden / In preparation",
    },
    {
      title: "Sold Properties",
      value: stats.sold,
      icon: BadgePercent,
      color: "text-red-400",
      borderColor: "border-red-500/35",
      bgGradient: "from-red-500/15 to-transparent",
      subtitle: "Closed transactions",
    },
    {
      title: "Rented Properties",
      value: stats.rented,
      icon: KeyRound,
      color: "text-purple-400",
      borderColor: "border-purple-500/35",
      bgGradient: "from-purple-500/15 to-transparent",
      subtitle: "Leased inventory",
    },
  ];

  return (
    <div className="p-6 sm:p-8 space-y-8 max-w-7xl">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#D9A928]/20">
        <div>
          <span className="text-xs uppercase tracking-wider text-[#F5C85B] font-semibold">
            Administrative Portal
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Meerut Property Dashboard
          </h1>
          <p className="text-xs text-[#B8B8B8] mt-1">
            Real-time management for property inventory, publishing status, and leads.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/properties/add"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#050505] shadow-lg shadow-[#D9A928]/25 hover:shadow-xl transition-all"
            style={{
              background:
                "linear-gradient(135deg, #F5C85B 0%, #D9A928 65%, #BF8C17 100%)",
            }}
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add New Property</span>
          </Link>
        </div>
      </div>

      {/* Statistics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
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
              <div className="flex items-center justify-between mb-3 relative z-10">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  {card.title}
                </span>
                <Icon className={`w-4 h-4 ${card.color}`} />
              </div>
              <div className="relative z-10">
                <div className="text-3xl font-extrabold text-white mb-1">
                  {card.value}
                </div>
                <span className="text-[11px] text-[#B8B8B8]">
                  {card.subtitle}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Launch & Market Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-[#0B0B0B] border border-[#D9A928]/30 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-white font-bold text-base border-b border-[#D9A928]/20 pb-3">
            <TrendingUp className="w-4 h-4 text-[#D9A928]" />
            <span>Operational Target: Meerut, UP</span>
          </div>
          <p className="text-xs text-[#B8B8B8] leading-relaxed">
            Currently configured for prime residential and commercial sectors in Meerut (Shastri Nagar, Modipuram, Pallavpuram, Ganga Nagar, Delhi Road).
          </p>
          <div className="space-y-2 pt-2 text-xs">
            <div className="flex justify-between py-1.5 border-b border-white/5">
              <span className="text-gray-400">Primary Locality Focus</span>
              <strong className="text-white">Shastri Nagar</strong>
            </div>
            <div className="flex justify-between py-1.5 border-b border-white/5">
              <span className="text-gray-400">Database Storage</span>
              <strong className="text-emerald-400">PostgreSQL Ready</strong>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-gray-400">Auth Shield</span>
              <strong className="text-[#F5C85B]">HTTP-Only Token Protected</strong>
            </div>
          </div>
        </div>

        {/* Quick Actions Card */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-[#0B0B0B] border border-[#D9A928]/30 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-[#D9A928]/20 pb-3">
            <h3 className="font-bold text-white text-base">Quick Operations</h3>
            <Link
              href="/admin/properties"
              className="text-xs text-[#F5C85B] hover:underline flex items-center gap-1"
            >
              <span>View Full Inventory Table</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href="/admin/properties/add"
              className="p-4 rounded-xl bg-[#141414] border border-gray-800 hover:border-[#D9A928] hover:bg-[#181818] transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#D9A928]/20 border border-[#D9A928]/30 flex items-center justify-center text-[#F5C85B]">
                  <PlusCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-[#F5C85B] transition-colors">
                    Add New Property
                  </h4>
                  <p className="text-[11px] text-gray-400">
                    Input specifications, pricing & photos
                  </p>
                </div>
              </div>
            </Link>

            <Link
              href="/admin/properties"
              className="p-4 rounded-xl bg-[#141414] border border-gray-800 hover:border-[#D9A928] hover:bg-[#181818] transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-[#F5C85B] transition-colors">
                    Manage Properties
                  </h4>
                  <p className="text-[11px] text-gray-400">
                    Filter, edit, publish or mark sold
                  </p>
                </div>
              </div>
            </Link>

            <Link
              href="/admin/enquiries"
              className="sm:col-span-2 p-4 rounded-xl bg-[#141414] border border-gray-800 hover:border-[#D9A928] hover:bg-[#181818] transition-all group flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Inbox className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-[#F5C85B] transition-colors flex items-center gap-2">
                    <span>Client Inquiries & Leads</span>
                    {enquiryStats.newCount > 0 && (
                      <span className="text-[10px] bg-[#D9A928] text-black font-extrabold px-1.5 py-0.5 rounded-full">
                        {enquiryStats.newCount} New
                      </span>
                    )}
                  </h4>
                  <p className="text-[11px] text-gray-400">
                    {enquiryStats.total} total leads • {enquiryStats.convertedCount} converted clients
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#F5C85B] group-hover:translate-x-1 transition-all" />
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Properties Section */}
      <div className="p-6 rounded-2xl bg-[#0B0B0B] border border-[#D9A928]/30 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-[#D9A928]/20 pb-3">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#D9A928]" />
            <h3 className="font-bold text-white text-base">Recent Property Listings</h3>
          </div>
          <Link
            href="/admin/properties"
            className="text-xs text-[#F5C85B] hover:underline"
          >
            View All ({recentProperties.length})
          </Link>
        </div>

        <div className="divide-y divide-gray-800/60">
          {recentProperties.slice(0, 5).map((prop) => (
            <div
              key={prop.id}
              className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#141414] px-2 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#D9A928]" />
                <div>
                  <span className="font-semibold text-white text-sm block">
                    {prop.title}
                  </span>
                  <div className="flex items-center gap-2 text-xs text-[#B8B8B8] mt-0.5">
                    <MapPin className="w-3 h-3 text-[#D9A928]" />
                    <span>
                      {prop.locality}, {prop.city}
                    </span>
                    <span>•</span>
                    <span className="text-[#F5C85B] font-semibold">
                      {formatPriceINR(prop.price)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 sm:self-center self-end">
                <span
                  className={`px-2.5 py-0.5 rounded text-[11px] font-semibold ${
                    prop.isPublished
                      ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                      : "bg-gray-800 text-gray-400"
                  }`}
                >
                  {prop.isPublished ? "Published" : "Draft"}
                </span>

                <Link
                  href={`/admin/properties/edit/${prop.id}`}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#141414] border border-gray-800 hover:border-[#D9A928] text-gray-300 hover:text-[#F5C85B]"
                >
                  Edit
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
