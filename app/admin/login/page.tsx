"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Lock, User, ShieldCheck, ArrowRight, AlertCircle } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin@hgsquare2026");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        router.push("/admin");
        router.refresh();
      } else {
        setError(data.message || "Invalid administrative credentials");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#D9A928]/10 via-transparent to-transparent pointer-events-none" />

      {/* Login Card */}
      <div className="relative z-10 max-w-md w-full bg-[#0B0B0B] border border-[#D9A928]/35 rounded-3xl p-8 shadow-2xl shadow-black/90">
        {/* Brand Logo */}
        <div className="flex flex-col items-center mb-8">
          <Link href="/">
            <div className="relative h-14 w-48 mb-3">
              <Image
                src="/logo.png"
                alt="HG Square Realtors"
                fill
                priority
                className="object-contain"
                sizes="192px"
              />
            </div>
          </Link>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#141414] border border-[#D9A928]/30 text-[11px] font-semibold text-[#F5C85B] uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D9A928]" />
            <span>Admin Control Portal</span>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-white mb-1">Administrative Access</h2>
          <p className="text-xs text-[#B8B8B8]">
            Sign in to manage Meerut properties, listings, and leads.
          </p>
        </div>

        {error && (
          <div className="mb-5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center gap-2.5 text-xs text-red-400">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-1.5 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#D9A928]" />
              <span>Username</span>
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D9A928] transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-300 mb-1.5 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#D9A928]" />
              <span>Password</span>
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full bg-[#141414] border border-gray-800 focus:border-[#D9A928] rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#D9A928] transition-all"
            />
          </div>

          {/* Quick Credential Hint for Local Testing */}
          <div className="p-3 rounded-xl bg-black/60 border border-white/5 text-[11px] text-gray-400 space-y-1">
            <div className="flex justify-between">
              <span>Demo Username:</span>
              <strong className="text-white">admin</strong>
            </div>
            <div className="flex justify-between">
              <span>Demo Password:</span>
              <strong className="text-white">admin@hgsquare2026</strong>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider text-[#050505] shadow-lg shadow-[#D9A928]/25 hover:shadow-xl hover:shadow-[#D9A928]/45 transition-all duration-300 disabled:opacity-50"
            style={{
              background:
                "linear-gradient(135deg, #F5C85B 0%, #D9A928 65%, #BF8C17 100%)",
            }}
          >
            {loading ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <span>Enter Admin Panel</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-xs text-[#B8B8B8] hover:text-[#F5C85B] transition-colors"
          >
            ← Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
