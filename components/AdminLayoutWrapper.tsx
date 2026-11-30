"use client";

import { usePathname } from "next/navigation";
import AdminSidebar from "./AdminSidebar";

export default function AdminLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/admin/login";

  if (isLoginPage) {
    return <main className="min-h-screen bg-[#050505]">{children}</main>;
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col">
      <AdminSidebar />
      <div className="lg:pl-72 flex-1 flex flex-col">{children}</div>
    </div>
  );
}
