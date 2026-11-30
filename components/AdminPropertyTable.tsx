"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Building,
  MapPin,
  RefreshCw,
  ExternalLink,
  ChevronDown,
  ShieldAlert,
} from "lucide-react";
import { Property, PropertyStatus } from "@/lib/types";
import { formatPriceINR } from "@/lib/format";
import PropertyDetails from "./PropertyDetails";

interface AdminPropertyTableProps {
  initialProperties: Property[];
  onRefresh?: () => void;
}

export default function AdminPropertyTable({
  initialProperties,
  onRefresh,
}: AdminPropertyTableProps) {
  const [properties, setProperties] = useState<Property[]>(initialProperties);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [deleteCandidate, setDeleteCandidate] = useState<Property | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [actionMessage, setActionMessage] = useState("");

  // Search & Filters
  const [search, setSearch] = useState("");
  const [filterCity, setFilterCity] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterPublish, setFilterPublish] = useState("all");
  const [sortBy, setSortBy] = useState<"latest" | "price-asc" | "price-desc">("latest");

  // Filter properties in memory or trigger server fetch
  const filteredProperties = properties
    .filter((prop) => {
      if (filterCity !== "all" && prop.city.toLowerCase() !== filterCity.toLowerCase()) {
        return false;
      }
      if (filterType !== "all" && !prop.propertyType.toLowerCase().includes(filterType.toLowerCase())) {
        return false;
      }
      if (filterStatus !== "all" && prop.propertyStatus !== filterStatus) {
        return false;
      }
      if (filterPublish === "published" && !prop.isPublished) return false;
      if (filterPublish === "draft" && prop.isPublished) return false;

      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          prop.title.toLowerCase().includes(q) ||
          prop.locality.toLowerCase().includes(q) ||
          prop.city.toLowerCase().includes(q) ||
          (prop.propertyId && prop.propertyId.toLowerCase().includes(q)) ||
          prop.id.toLowerCase().includes(q)
        );
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  // Action: Toggle Publish / Unpublish
  const handleTogglePublish = async (prop: Property) => {
    try {
      const res = await fetch(`/api/properties/${prop.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPublished: !prop.isPublished }),
      });

      if (res.ok) {
        setProperties((prev) =>
          prev.map((p) =>
            p.id === prop.id ? { ...p, isPublished: !p.isPublished } : p
          )
        );
        showMessage(
          `Property ${!prop.isPublished ? "Published" : "Unpublished"} successfully`
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Action: Change Status (Available, Sold, Rented, Under Negotiation)
  const handleChangeStatus = async (prop: Property, newStatus: PropertyStatus) => {
    try {
      const res = await fetch(`/api/properties/${prop.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ propertyStatus: newStatus }),
      });

      if (res.ok) {
        setProperties((prev) =>
          prev.map((p) =>
            p.id === prop.id ? { ...p, propertyStatus: newStatus } : p
          )
        );
        showMessage(`Status updated to ${newStatus}`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Action: Delete Property
  const handleDeleteConfirm = async () => {
    if (!deleteCandidate) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/properties/${deleteCandidate.id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setProperties((prev) => prev.filter((p) => p.id !== deleteCandidate.id));
        showMessage("Property permanently deleted");
        setDeleteCandidate(null);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsDeleting(false);
    }
  };

  const showMessage = (msg: string) => {
    setActionMessage(msg);
    setTimeout(() => setActionMessage(""), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {actionMessage && (
        <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-xs font-semibold flex items-center gap-2 animate-fade-in shadow-lg">
          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{actionMessage}</span>
        </div>
      )}

      {/* Search & Filter Toolbar */}
      <div className="bg-[#0B0B0B] border border-[#D9A928]/30 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          {/* Search bar */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title or locality..."
              className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none"
            />
          </div>

          {/* Quick Add Button */}
          <Link
            href="/admin/properties/add"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#050505] shadow-md shadow-[#D9A928]/20 hover:shadow-lg transition-all"
            style={{
              background:
                "linear-gradient(135deg, #F5C85B 0%, #D9A928 65%, #BF8C17 100%)",
            }}
          >
            <span>+ Add New Property</span>
          </Link>
        </div>

        {/* Filter Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3 pt-2 border-t border-[#D9A928]/15 text-xs">
          <div>
            <label className="text-[11px] text-gray-400 block mb-1">City</label>
            <select
              value={filterCity}
              onChange={(e) => setFilterCity(e.target.value)}
              className="w-full bg-[#141414] border border-gray-800 rounded-lg px-2.5 py-1.5 text-white focus:outline-none focus:border-[#D9A928]"
            >
              <option value="all">All Cities</option>
              <option value="Moradabad">Moradabad</option>
              <option value="Noida">Noida</option>
              <option value="Hapur">Hapur</option>
              <option value="Rampur">Rampur</option>
              <option value="Delhi">Delhi</option>
              <option value="Ghaziabad">Ghaziabad</option>
              <option value="Meerut">Meerut</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] text-gray-400 block mb-1">Property Type</label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full bg-[#141414] border border-gray-800 rounded-lg px-2.5 py-1.5 text-white focus:outline-none focus:border-[#D9A928]"
            >
              <option value="all">All Types</option>
              <option value="Independent House">Independent House</option>
              <option value="Apartment">Apartment</option>
              <option value="Residential Plot">Residential Plot</option>
              <option value="Commercial Office">Commercial Office</option>
              <option value="Villa">Villa</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] text-gray-400 block mb-1">Status</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full bg-[#141414] border border-gray-800 rounded-lg px-2.5 py-1.5 text-white focus:outline-none focus:border-[#D9A928]"
            >
              <option value="all">All Statuses</option>
              <option value="Available">Available</option>
              <option value="Sold">Sold</option>
              <option value="Rented">Rented</option>
              <option value="Under Construction">Under Construction</option>
              <option value="Unavailable">Unavailable</option>
              <option value="Under Negotiation">Under Negotiation</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] text-gray-400 block mb-1">Visibility</label>
            <select
              value={filterPublish}
              onChange={(e) => setFilterPublish(e.target.value)}
              className="w-full bg-[#141414] border border-gray-800 rounded-lg px-2.5 py-1.5 text-white focus:outline-none focus:border-[#D9A928]"
            >
              <option value="all">All Visibility</option>
              <option value="published">Published Only</option>
              <option value="draft">Drafts Only</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] text-gray-400 block mb-1">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full bg-[#141414] border border-gray-800 rounded-lg px-2.5 py-1.5 text-white focus:outline-none focus:border-[#D9A928]"
            >
              <option value="latest">Latest Added</option>
              <option value="price-asc">Price (Low to High)</option>
              <option value="price-desc">Price (High to Low)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Property Table */}
      <div className="bg-[#0B0B0B] border border-[#D9A928]/30 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#121212] border-b border-[#D9A928]/20 text-gray-400 uppercase tracking-wider font-semibold">
              <tr>
                <th className="py-3.5 px-4 w-12 text-center">S.No.</th>
                <th className="py-3.5 px-4">Property</th>
                <th className="py-3.5 px-4">Location</th>
                <th className="py-3.5 px-4">Price</th>
                <th className="py-3.5 px-4">Type</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Visibility</th>
                <th className="py-3.5 px-4">Date Added</th>
                <th className="py-3.5 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60 text-gray-300">
              {filteredProperties.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-gray-400">
                    No properties match your filter criteria.
                  </td>
                </tr>
              ) : (
                filteredProperties.map((prop, idx) => (
                  <tr
                    key={prop.id}
                    className="hover:bg-[#141414] transition-colors group"
                  >
                    {/* S.No. */}
                    <td className="py-3 px-4 text-center text-gray-400 font-medium">
                      {idx + 1}
                    </td>

                    {/* Image & Title */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-14 h-12 rounded-lg overflow-hidden bg-black/60 shrink-0 border border-gray-800">
                          <Image
                            src={prop.featuredImage || prop.images[0] || "/placeholder-house.jpg"}
                            alt={prop.title}
                            fill
                            className="object-cover"
                            sizes="56px"
                          />
                        </div>
                        <div className="max-w-xs">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-semibold text-white block group-hover:text-[#F5C85B] transition-colors truncate">
                              {prop.title}
                            </span>
                            {prop.propertyId && (
                              <span className="text-[10px] font-mono font-bold text-[#F5C85B] bg-[#141414] px-1.5 py-0.5 rounded border border-[#D9A928]/30">
                                {prop.propertyId}
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] text-gray-400 flex items-center gap-1 mt-0.5">
                            <span>{prop.bedrooms}</span>
                            <span>•</span>
                            <span>{prop.builtUpArea} Sq. Ft.</span>
                            {prop.isSampleDemo && (
                              <span className="text-[10px] text-[#F5C85B] bg-[#1a1600] px-1 rounded border border-[#D9A928]/30 ml-1">
                                Demo
                              </span>
                            )}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Location */}
                    <td className="py-3 px-4 text-gray-300">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#D9A928] shrink-0" />
                        <span className="truncate max-w-[150px]">
                          {prop.locality}, {prop.city}
                        </span>
                      </div>
                    </td>

                    {/* Price */}
                    <td className="py-3 px-4">
                      <span className="font-bold text-[#F5C85B]">
                        {formatPriceINR(prop.price)}
                      </span>
                    </td>

                    {/* Listing Type & Property Type */}
                    <td className="py-3 px-4">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[11px] font-semibold ${
                          prop.listingType === "For Sale"
                            ? "bg-[#D9A928]/15 text-[#F5C85B] border border-[#D9A928]/30"
                            : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                        }`}
                      >
                        {prop.listingType}
                      </span>
                      <span className="block text-[11px] text-gray-400 mt-0.5">
                        {prop.propertyType}
                      </span>
                    </td>

                    {/* Status Dropdown / Badge */}
                    <td className="py-3 px-4">
                      <select
                        value={prop.propertyStatus}
                        onChange={(e) =>
                          handleChangeStatus(prop, e.target.value as PropertyStatus)
                        }
                        className={`text-[11px] font-semibold rounded-lg px-2 py-1 bg-[#141414] border focus:outline-none cursor-pointer ${
                          prop.propertyStatus === "Available"
                            ? "border-emerald-500/40 text-emerald-400 bg-emerald-500/10"
                            : prop.propertyStatus === "Under Construction"
                            ? "border-amber-500/40 text-amber-400 bg-amber-500/10"
                            : prop.propertyStatus === "Sold"
                            ? "border-red-500/40 text-red-400 bg-red-500/10"
                            : prop.propertyStatus === "Rented"
                            ? "border-purple-500/40 text-purple-400 bg-purple-500/10"
                            : "border-gray-700 text-gray-400"
                        }`}
                      >
                        <option value="Available">Available</option>
                        <option value="Sold">Sold</option>
                        <option value="Rented">Rented</option>
                        <option value="Under Construction">Under Construction</option>
                        <option value="Unavailable">Unavailable</option>
                        <option value="Under Negotiation">Under Negotiation</option>
                      </select>
                    </td>

                    {/* Visibility Toggle Button */}
                    <td className="py-3 px-4">
                      <button
                        type="button"
                        onClick={() => handleTogglePublish(prop)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${
                          prop.isPublished
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20"
                            : "bg-gray-800/40 text-gray-400 border border-gray-700 hover:bg-gray-700/40"
                        }`}
                      >
                        {prop.isPublished ? (
                          <>
                            <CheckCircle className="w-3 h-3 text-emerald-400" />
                            <span>Published</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3 h-3 text-gray-400" />
                            <span>Draft</span>
                          </>
                        )}
                      </button>
                    </td>

                    {/* Date Added */}
                    <td className="py-3 px-4 text-gray-400 text-[11px]">
                      {new Date(prop.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        {/* View Details */}
                        <button
                          type="button"
                          onClick={() => setSelectedProperty(prop)}
                          className="p-1.5 rounded-lg bg-[#141414] border border-gray-800 text-gray-300 hover:text-[#F5C85B] hover:border-[#F5C85B] transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>

                        {/* Edit Property */}
                        <Link
                          href={`/admin/properties/edit/${prop.id}`}
                          className="p-1.5 rounded-lg bg-[#141414] border border-gray-800 text-gray-300 hover:text-[#F5C85B] hover:border-[#F5C85B] transition-colors"
                          title="Edit Property"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </Link>

                        {/* Delete Property */}
                        <button
                          type="button"
                          onClick={() => setDeleteCandidate(prop)}
                          className="p-1.5 rounded-lg bg-[#141414] border border-gray-800 text-red-400 hover:text-red-300 hover:border-red-500 transition-colors"
                          title="Delete Property"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteCandidate && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative bg-[#0B0B0B] border border-red-500/40 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 mx-auto mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <h3 className="text-lg font-bold text-white text-center mb-1">
              Confirm Property Deletion
            </h3>
            <p className="text-xs text-[#B8B8B8] text-center mb-4">
              Are you sure you want to permanently delete:
              <br />
              <strong className="text-white mt-1 block">
                {deleteCandidate.title}
              </strong>
              This action cannot be undone and will immediately remove the listing from public views.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteCandidate(null)}
                className="py-2.5 rounded-xl text-xs font-semibold uppercase text-gray-300 bg-[#141414] border border-gray-800 hover:bg-gray-800"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleDeleteConfirm}
                className="py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-red-600 hover:bg-red-500 transition-colors disabled:opacity-50"
              >
                {isDeleting ? "Deleting..." : "Delete Permanently"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Property Modal */}
      {selectedProperty && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="relative bg-[#0B0B0B] border border-[#D9A928]/40 rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl">
            <PropertyDetails
              property={selectedProperty}
              isModal={true}
              onClose={() => setSelectedProperty(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
