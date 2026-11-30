"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  PlusCircle,
  ExternalLink,
  LogOut,
  Shield,
  Menu,
  X,
  ChevronRight,
  Inbox,
} from "lucide-react";

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (pathname === "/admin/login") {
    return null;
  }

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
      router.push("/admin/login");
      router.refresh();
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  const navItems = [
    {
      name: "Dashboard",
      href: "/admin",
      icon: LayoutDashboard,
      exact: true,
    },
    {
      name: "Manage Properties",
      href: "/admin/properties",
      icon: Building2,
      exact: false,
    },
    {
      name: "Add New Property",
      href: "/admin/properties/add",
      icon: PlusCircle,
      exact: true,
    },
    {
      name: "Client Enquiries",
      href: "/admin/enquiries",
      icon: Inbox,
      exact: false,
    },
  ];

  return (
    <>
      {/* Mobile Top Header */}
      <div className="lg:hidden flex items-center justify-between p-4 bg-[#0B0B0B] border-b border-[#D9A928]/30 sticky top-0 z-40">
        <Link href="/admin" className="flex items-center gap-2">
          <div className="relative h-9 w-32">
            <Image
              src="/logo.png"
              alt="HG Square Realtors"
              fill
              className="object-contain"
              sizes="128px"
            />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#F5C85B] bg-[#141414] px-2 py-0.5 rounded border border-[#D9A928]/30">
            Admin
          </span>
        </Link>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-lg bg-[#141414] border border-[#D9A928]/30 text-gray-300"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Desktop & Mobile Drawer */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-[#0B0B0B] border-r border-[#D9A928]/25 flex flex-col justify-between transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div>
          {/* Logo Brand Box */}
          <div className="p-6 border-b border-[#D9A928]/20 flex flex-col gap-2">
            <Link href="/" className="inline-block">
              <div className="relative h-12 w-44">
                <Image
                  src="/logo.png"
                  alt="HG Square Realtors"
                  fill
                  className="object-contain object-left"
                  sizes="176px"
                />
              </div>
            </Link>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs font-bold uppercase tracking-widest text-[#F5C85B]">
                Management Panel
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5">
            <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-3 py-2">
              Main Menu
            </div>
            {navItems.map((item) => {
              const isActive = item.exact
                ? pathname === item.href
                : pathname === item.href || (pathname.startsWith(item.href) && pathname !== "/admin/properties/add");

              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-[#D9A928]/20 to-transparent text-[#F5C85B] border-l-4 border-[#D9A928]"
                      : "text-gray-300 hover:bg-[#141414] hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? "text-[#F5C85B]" : "text-gray-400"}`} />
                    <span>{item.name}</span>
                  </div>
                  {isActive && <ChevronRight className="w-4 h-4 text-[#F5C85B]" />}
                </Link>
              );
            })}

            <div className="pt-4 mt-4 border-t border-[#D9A928]/15">
              <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-3 py-2">
                Public Gateway
              </div>
              <Link
                href="/"
                target="_blank"
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm text-gray-300 hover:bg-[#141414] hover:text-[#F5C85B] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <ExternalLink className="w-4 h-4 text-[#D9A928]" />
                  <span>View Public Website</span>
                </div>
              </Link>
            </div>
          </nav>
        </div>

        {/* User Info & Logout Footer */}
        <div className="p-4 border-t border-[#D9A928]/20 bg-[#080808]">
          <div className="flex items-center gap-3 mb-3 p-2.5 rounded-xl bg-[#121212] border border-white/5">
            <div className="w-9 h-9 rounded-lg bg-[#D9A928]/20 border border-[#D9A928]/40 flex items-center justify-center text-[#F5C85B]">
              <Shield className="w-4 h-4" />
            </div>
            <div className="truncate">
              <span className="text-xs font-bold text-white block">Super Admin</span>
              <span className="text-[11px] text-gray-400">admin@hgsquare</span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-red-400 border border-red-500/20 hover:bg-red-500/10 hover:border-red-500/40 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Backdrop for mobile */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/80 lg:hidden backdrop-blur-sm"
        />
      )}
    </>
  );
}
