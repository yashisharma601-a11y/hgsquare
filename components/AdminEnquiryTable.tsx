"use client";

import { useState } from "react";
import {
  Search,
  Filter,
  Download,
  Eye,
  Trash2,
  CheckCircle,
  X,
  Phone,
  MessageCircle,
  Mail,
  AlertTriangle,
  User,
  MapPin,
  Calendar,
  Building,
  Save,
  Clock,
  Sparkles,
} from "lucide-react";
import { PropertyEnquiry, EnquiryStatus } from "@/lib/types";

interface AdminEnquiryTableProps {
  initialEnquiries: PropertyEnquiry[];
}

export default function AdminEnquiryTable({
  initialEnquiries,
}: AdminEnquiryTableProps) {
  const [enquiries, setEnquiries] = useState<PropertyEnquiry[]>(initialEnquiries);
  const [selectedEnquiry, setSelectedEnquiry] = useState<PropertyEnquiry | null>(null);
  const [deleteCandidate, setDeleteCandidate] = useState<PropertyEnquiry | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [actionMessage, setActionMessage] = useState("");

  // Filters & Search
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterDate, setFilterDate] = useState("");
  const [sortBy, setSortBy] = useState<"latest" | "oldest">("latest");

  // Editing notes in modal
  const [modalNotes, setModalNotes] = useState("");
  const [modalStatus, setModalStatus] = useState<EnquiryStatus>("New");
  const [isSavingModal, setIsSavingModal] = useState(false);

  // Filtered enquiries
  const filteredEnquiries = enquiries
    .filter((enq) => {
      if (filterType !== "all" && enq.enquiryType !== filterType) {
        return false;
      }
      if (filterStatus !== "all" && enq.status !== filterStatus) {
        return false;
      }
      if (filterDate) {
        const enqDate = enq.createdAt.split("T")[0];
        if (enqDate !== filterDate) return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          enq.fullName.toLowerCase().includes(q) ||
          enq.mobile.toLowerCase().includes(q) ||
          enq.email.toLowerCase().includes(q) ||
          (enq.preferredLocation && enq.preferredLocation.toLowerCase().includes(q)) ||
          enq.city.toLowerCase().includes(q)
        );
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "oldest") {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  const showNotification = (msg: string) => {
    setActionMessage(msg);
    setTimeout(() => setActionMessage(""), 4000);
  };

  // Change Status in row directly
  const handleStatusChange = async (enquiry: PropertyEnquiry, newStatus: EnquiryStatus) => {
    try {
      const res = await fetch(`/api/enquiries/${enquiry.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        setEnquiries((prev) =>
          prev.map((e) => (e.id === enquiry.id ? { ...e, status: newStatus } : e))
        );
        showNotification(`Enquiry status updated to ${newStatus}`);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Open Details Modal
  const openDetailsModal = (enquiry: PropertyEnquiry) => {
    setSelectedEnquiry(enquiry);
    setModalStatus(enquiry.status);
    setModalNotes(enquiry.notes || "");
  };

  // Save Modal Updates (Status + Notes)
  const handleSaveModal = async () => {
    if (!selectedEnquiry) return;
    setIsSavingModal(true);

    try {
      const res = await fetch(`/api/enquiries/${selectedEnquiry.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: modalStatus,
          notes: modalNotes,
        }),
      });

      if (res.ok) {
        setEnquiries((prev) =>
          prev.map((e) =>
            e.id === selectedEnquiry.id
              ? { ...e, status: modalStatus, notes: modalNotes }
              : e
          )
        );
        setSelectedEnquiry({
          ...selectedEnquiry,
          status: modalStatus,
          notes: modalNotes,
        });
        showNotification("Enquiry details and notes updated successfully");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSavingModal(false);
    }
  };

  // Delete Enquiry
  const handleDeleteConfirm = async () => {
    if (!deleteCandidate) return;
    setIsDeleting(true);

    try {
      const res = await fetch(`/api/enquiries/${deleteCandidate.id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setEnquiries((prev) => prev.filter((e) => e.id !== deleteCandidate.id));
        showNotification("Enquiry removed successfully");
        setDeleteCandidate(null);
        if (selectedEnquiry?.id === deleteCandidate.id) {
          setSelectedEnquiry(null);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsDeleting(false);
    }
  };

  // Trigger CSV Export
  const handleExportCSV = () => {
    const params = new URLSearchParams();
    if (filterType !== "all") params.set("enquiryType", filterType);
    if (filterStatus !== "all") params.set("status", filterStatus);
    if (search.trim()) params.set("search", search.trim());

    window.open(`/api/enquiries/export?${params.toString()}`, "_blank");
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

      {/* Filter and Search Bar */}
      <div className="bg-[#0B0B0B] border border-[#D9A928]/30 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by client name, mobile or email..."
              className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none"
            />
          </div>

          {/* Export to CSV Button */}
          <button
            type="button"
            onClick={handleExportCSV}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#050505] shadow-md shadow-[#D9A928]/20 hover:shadow-lg transition-all"
            style={{
              background:
                "linear-gradient(135deg, #F5C85B 0%, #D9A928 65%, #BF8C17 100%)",
            }}
          >
            <Download className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Export to CSV</span>
          </button>
        </div>

        {/* Filter Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-[#D9A928]/15 text-xs">
          <div>
            <label className="text-[11px] text-gray-400 block mb-1">Enquiry Type</label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full bg-[#141414] border border-gray-800 rounded-lg px-2.5 py-1.5 text-white focus:outline-none focus:border-[#D9A928]"
            >
              <option value="all">All Enquiry Types</option>
              <option value="Buying a Property">Buying a Property</option>
              <option value="Selling a Property">Selling a Property</option>
              <option value="Renting a Property">Renting a Property</option>
              <option value="Commercial Property">Commercial Property</option>
              <option value="Residential Property">Residential Property</option>
              <option value="Property Investment">Property Investment</option>
              <option value="General Enquiry">General Enquiry</option>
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
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Follow-up">Follow-up</option>
              <option value="In Progress">In Progress</option>
              <option value="Converted">Converted</option>
              <option value="Closed">Closed</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] text-gray-400 block mb-1">Date</label>
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="w-full bg-[#141414] border border-gray-800 rounded-lg px-2.5 py-1.5 text-white focus:outline-none focus:border-[#D9A928]"
            />
          </div>

          <div>
            <label className="text-[11px] text-gray-400 block mb-1">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full bg-[#141414] border border-gray-800 rounded-lg px-2.5 py-1.5 text-white focus:outline-none focus:border-[#D9A928]"
            >
              <option value="latest">Latest Received</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-[#0B0B0B] border border-[#D9A928]/30 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#121212] border-b border-[#D9A928]/20 text-gray-400 uppercase tracking-wider font-semibold">
              <tr>
                <th className="py-3.5 px-4 w-12 text-center">S.No.</th>
                <th className="py-3.5 px-4">Client Name</th>
                <th className="py-3.5 px-4">Mobile</th>
                <th className="py-3.5 px-4">Email</th>
                <th className="py-3.5 px-4">Enquiry Type</th>
                <th className="py-3.5 px-4">Location</th>
                <th className="py-3.5 px-4">Budget / Price</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60 text-gray-300">
              {filteredEnquiries.length === 0 ? (
                <tr>
                  <td colSpan={10} className="py-12 text-center text-gray-400">
                    No client enquiries match your current filters.
                  </td>
                </tr>
              ) : (
                filteredEnquiries.map((enq, idx) => (
                  <tr
                    key={enq.id}
                    className="hover:bg-[#141414] transition-colors group"
                  >
                    {/* S.No. */}
                    <td className="py-3 px-4 text-center text-gray-400 font-medium">
                      {idx + 1}
                    </td>

                    {/* Name */}
                    <td className="py-3 px-4 font-semibold text-white">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="group-hover:text-[#F5C85B] transition-colors">
                          {enq.fullName}
                        </span>
                        {enq.status === "New" && (
                          <span className="w-2 h-2 rounded-full bg-[#D9A928] animate-pulse" />
                        )}
                        {enq.source && enq.source.includes("Popup") && (
                          <span className="text-[10px] bg-[#D9A928]/20 text-[#F5C85B] border border-[#D9A928]/40 px-1.5 py-0.5 rounded font-bold">
                            Popup
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-gray-400 block font-normal">
                        Via {enq.contactMethod}
                      </span>
                    </td>

                    {/* Mobile */}
                    <td className="py-3 px-4 font-medium text-gray-200">
                      <div className="flex items-center gap-1.5">
                        <Phone className="w-3 h-3 text-[#D9A928]" />
                        <span>{enq.mobile}</span>
                      </div>
                    </td>

                    {/* Email */}
                    <td className="py-3 px-4 text-gray-400 max-w-[150px] truncate">
                      {enq.email}
                    </td>

                    {/* Enquiry Type & Linked Property */}
                    <td className="py-3 px-4">
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#D9A928]/15 text-[#F5C85B] border border-[#D9A928]/30">
                        {enq.enquiryType}
                      </span>
                      {enq.propertyTitle ? (
                        <span
                          className="block text-[11px] text-white font-medium truncate max-w-[180px] mt-0.5"
                          title={enq.propertyTitle}
                        >
                          🏠 {enq.propertyTitle}
                        </span>
                      ) : enq.propertyType ? (
                        <span className="block text-[11px] text-gray-400 mt-0.5">
                          {enq.propertyType}
                        </span>
                      ) : null}
                    </td>

                    {/* Location */}
                    <td className="py-3 px-4 text-gray-300">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#D9A928]" />
                        <span>
                          {enq.preferredLocation || enq.customLocation || enq.city || "—"}
                        </span>
                      </div>
                    </td>

                    {/* Budget / Price */}
                    <td className="py-3 px-4 font-semibold text-[#F5C85B]">
                      {enq.budget || enq.expectedSellingPrice || enq.monthlyRentalBudget || "—"}
                    </td>

                    {/* Date */}
                    <td className="py-3 px-4 text-gray-400 text-[11px]">
                      {new Date(enq.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>

                    {/* Status Dropdown */}
                    <td className="py-3 px-4">
                      <select
                        value={enq.status}
                        onChange={(e) =>
                          handleStatusChange(enq, e.target.value as EnquiryStatus)
                        }
                        className={`text-[11px] font-semibold rounded-lg px-2 py-1 bg-[#141414] border focus:outline-none cursor-pointer ${
                          enq.status === "New"
                            ? "border-[#D9A928] text-[#F5C85B] bg-[#D9A928]/10"
                            : enq.status === "Contacted"
                            ? "border-blue-500/40 text-blue-400"
                            : enq.status === "Follow-up"
                            ? "border-purple-500/40 text-purple-400 bg-purple-500/10"
                            : enq.status === "In Progress"
                            ? "border-amber-500/40 text-amber-400"
                            : enq.status === "Converted"
                            ? "border-emerald-500/40 text-emerald-400"
                            : "border-gray-700 text-gray-400"
                        }`}
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Follow-up">Follow-up</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Converted">Converted</option>
                        <option value="Closed">Closed</option>
                      </select>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openDetailsModal(enq)}
                          className="p-1.5 rounded-lg bg-[#141414] border border-gray-800 text-gray-300 hover:text-[#F5C85B] hover:border-[#F5C85B] transition-colors"
                          title="View Complete Details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteCandidate(enq)}
                          className="p-1.5 rounded-lg bg-[#141414] border border-gray-800 text-red-400 hover:text-red-300 hover:border-red-500 transition-colors"
                          title="Delete Enquiry"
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

      {/* Detailed Modal View */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="relative bg-[#0B0B0B] border border-[#D9A928]/40 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto space-y-6">
            <button
              onClick={() => setSelectedEnquiry(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-[#141414] border border-gray-800 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="border-b border-[#D9A928]/20 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F5C85B] block mb-1">
                Client Enquiry Record
              </span>
              <h3 className="text-2xl font-bold text-white">
                {selectedEnquiry.fullName}
              </h3>
              <p className="text-xs text-[#B8B8B8] mt-1 flex items-center gap-2 flex-wrap">
                <span>Received: {new Date(selectedEnquiry.createdAt).toLocaleString("en-IN")}</span>
                <span>•</span>
                <span className="text-[#F5C85B] font-semibold">Source: {selectedEnquiry.source || "Contact Page"}</span>
                <span>•</span>
                <span className="text-emerald-400">Consent Verified</span>
              </p>
            </div>

            {/* Client Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-[#121212] border border-[#D9A928]/20 text-xs">
              <div>
                <span className="text-gray-400 block mb-0.5">Mobile Number:</span>
                <a
                  href={`tel:${selectedEnquiry.mobile}`}
                  className="font-bold text-[#F5C85B] hover:underline flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{selectedEnquiry.mobile}</span>
                </a>
              </div>

              <div>
                <span className="text-gray-400 block mb-0.5">Email Address:</span>
                <a
                  href={`mailto:${selectedEnquiry.email}`}
                  className="font-bold text-white hover:underline flex items-center gap-1.5 truncate"
                >
                  <Mail className="w-3.5 h-3.5 text-[#D9A928]" />
                  <span>{selectedEnquiry.email}</span>
                </a>
              </div>

              {selectedEnquiry.whatsappNumber && (
                <div>
                  <span className="text-gray-400 block mb-0.5">WhatsApp Number:</span>
                  <a
                    href={`https://wa.me/91${selectedEnquiry.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-emerald-400 hover:underline flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>+91 {selectedEnquiry.whatsappNumber}</span>
                  </a>
                </div>
              )}

              <div>
                <span className="text-gray-400 block mb-0.5">City & Preferred Contact:</span>
                <span className="font-medium text-white">
                  {selectedEnquiry.city} • via {selectedEnquiry.contactMethod} ({selectedEnquiry.preferredContactTime || "Anytime"})
                </span>
              </div>

              <div>
                <span className="text-gray-400 block mb-0.5">Enquiry Type:</span>
                <span className="font-bold text-[#F5C85B]">
                  {selectedEnquiry.enquiryType}
                </span>
              </div>

              {selectedEnquiry.siteVisitDate && (
                <div>
                  <span className="text-gray-400 block mb-0.5">Requested Site Visit Date:</span>
                  <span className="font-bold text-emerald-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{new Date(selectedEnquiry.siteVisitDate).toLocaleDateString("en-IN", { dateStyle: "medium" })}</span>
                  </span>
                </div>
              )}
            </div>

            {/* Property Specifics */}
            <div className="p-4 rounded-2xl bg-[#121212] border border-[#D9A928]/20 space-y-2 text-xs">
              <h4 className="font-bold text-white uppercase tracking-wider text-[11px] text-[#F5C85B]">
                Property Requirements & Parameters
              </h4>

              {selectedEnquiry.propertyTitle && (
                <div className="p-2.5 rounded-xl bg-[#181818] border border-[#D9A928]/30 flex items-center justify-between">
                  <div>
                    <span className="text-gray-400 text-[10px] uppercase block">Linked Property Title</span>
                    <span className="font-bold text-white text-xs">{selectedEnquiry.propertyTitle}</span>
                  </div>
                  {selectedEnquiry.propertyId && (
                    <span className="text-[10px] text-gray-400 bg-black/50 px-2 py-1 rounded border border-gray-800">
                      ID: {selectedEnquiry.propertyId}
                    </span>
                  )}
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 pt-1">
                {selectedEnquiry.propertyType && (
                  <div>
                    <span className="text-gray-400 block">Property Type:</span>
                    <span className="text-white font-medium">{selectedEnquiry.propertyType}</span>
                  </div>
                )}
                {selectedEnquiry.bhk && (
                  <div>
                    <span className="text-gray-400 block">BHK / Configuration:</span>
                    <span className="text-white font-medium">{selectedEnquiry.bhk}</span>
                  </div>
                )}
                {(selectedEnquiry.preferredLocation || selectedEnquiry.customLocation) && (
                  <div>
                    <span className="text-gray-400 block">Location:</span>
                    <span className="text-white font-medium">
                      {selectedEnquiry.preferredLocation || selectedEnquiry.customLocation}
                    </span>
                  </div>
                )}
                {selectedEnquiry.budget && (
                  <div>
                    <span className="text-gray-400 block">Budget:</span>
                    <span className="text-[#F5C85B] font-bold">{selectedEnquiry.budget}</span>
                  </div>
                )}
                {selectedEnquiry.expectedSellingPrice && (
                  <div>
                    <span className="text-gray-400 block">Expected Selling Price:</span>
                    <span className="text-[#F5C85B] font-bold">{selectedEnquiry.expectedSellingPrice}</span>
                  </div>
                )}
                {selectedEnquiry.propertyArea && (
                  <div>
                    <span className="text-gray-400 block">Property Area:</span>
                    <span className="text-white font-medium">{selectedEnquiry.propertyArea}</span>
                  </div>
                )}
                {selectedEnquiry.propertySize && (
                  <div>
                    <span className="text-gray-400 block">Preferred Size:</span>
                    <span className="text-white font-medium">{selectedEnquiry.propertySize}</span>
                  </div>
                )}
                {selectedEnquiry.monthlyRentalBudget && (
                  <div>
                    <span className="text-gray-400 block">Rental Budget:</span>
                    <span className="text-[#F5C85B] font-bold">{selectedEnquiry.monthlyRentalBudget}</span>
                  </div>
                )}
                {selectedEnquiry.subject && (
                  <div className="col-span-2">
                    <span className="text-gray-400 block">Subject:</span>
                    <span className="text-white font-medium">{selectedEnquiry.subject}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Message */}
            <div className="p-4 rounded-2xl bg-[#121212] border border-[#D9A928]/20 space-y-1.5 text-xs">
              <span className="font-bold text-gray-400 uppercase tracking-wider text-[11px]">
                Client Message / Requirements:
              </span>
              <p className="text-white leading-relaxed whitespace-pre-line">
                {selectedEnquiry.message}
              </p>
            </div>

            {/* Status Update & Internal Notes Form */}
            <div className="p-4 rounded-2xl bg-[#141414] border border-[#D9A928]/35 space-y-4 text-xs">
              <h4 className="font-bold text-white uppercase tracking-wider text-[11px] text-[#F5C85B]">
                Internal Follow-Up & Stage Status
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-300 block mb-1 font-semibold">Lead Status</label>
                  <select
                    value={modalStatus}
                    onChange={(e) => setModalStatus(e.target.value as EnquiryStatus)}
                    className="w-full bg-[#1c1c1c] border border-gray-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#D9A928]"
                  >
                    <option value="New">New Lead</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Follow-up">Follow-up</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Converted">Converted Client</option>
                    <option value="Closed">Closed</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-gray-300 block mb-1 font-semibold">Internal Team Notes</label>
                  <textarea
                    rows={3}
                    value={modalNotes}
                    onChange={(e) => setModalNotes(e.target.value)}
                    placeholder="Add follow-up notes, discussion details, or viewing schedules..."
                    className="w-full bg-[#1c1c1c] border border-gray-700 rounded-xl px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-[#D9A928]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-1">
                <button
                  type="button"
                  disabled={isSavingModal}
                  onClick={handleSaveModal}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#050505] gold-gradient-bg shadow-md"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{isSavingModal ? "Saving..." : "Update Notes & Status"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteCandidate && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative bg-[#0B0B0B] border border-red-500/40 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 mx-auto mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <h3 className="text-lg font-bold text-white text-center mb-1">
              Confirm Enquiry Deletion
            </h3>
            <p className="text-xs text-[#B8B8B8] text-center mb-4">
              Are you sure you want to permanently delete the enquiry from:
              <br />
              <strong className="text-white mt-1 block">
                {deleteCandidate.fullName} ({deleteCandidate.mobile})
              </strong>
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
    </div>
  );
}
