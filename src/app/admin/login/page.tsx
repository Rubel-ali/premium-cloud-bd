"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { loginAdmin, isAdminAuthenticated } from "../../../lib/actions";
import { Lock, Mail, ShieldAlert, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // If already authenticated, redirect to /admin
  useEffect(() => {
    async function checkAuth() {
      const authenticated = await isAdminAuthenticated();
      if (authenticated) {
        router.push("/admin");
      }
    }
    checkAuth();
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await loginAdmin(email, password);
      if (res.success) {
        router.push("/admin");
        router.refresh();
      } else {
        setError(res.error || "Invalid credentials.");
        setLoading(false);
      }
    } catch (err) {
      console.error("Login submission error:", err);
      setError("An unexpected error occurred. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 px-4 relative overflow-hidden">
      {/* Background visual glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[450px] h-[450px] bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-full max-w-md relative z-10 space-y-8 animate-fadeIn">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Storefront
        </Link>

        {/* Brand/Header */}
        <div className="text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white font-bold text-xl shadow-lg shadow-indigo-500/25 mx-auto">
            P
          </span>
          <h2 className="mt-6 text-2xl font-extrabold tracking-tight text-white">
            Admin Portal
          </h2>
          <p className="mt-2 text-xs text-zinc-500">
            Authorized access only. Sign in with your administrator credentials.
          </p>
        </div>

        {/* Login Card */}
        <div className="p-8 rounded-2xl glass space-y-6">
          {error && (
            <div className="p-3 rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 flex items-center gap-2.5 text-xs">
              <ShieldAlert className="h-4 w-4 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
                  <Mail className="h-4 w-4" />
                </span>
                <input
                  type="email"
                  id="email"
                  required
                  placeholder="admin@premiumcloud.bd"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-white/5 bg-zinc-900/50 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500/50 transition-all text-xs"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="password" className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
                  <Lock className="h-4 w-4" />
                </span>
                <input
                  type="password"
                  id="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-white/5 bg-zinc-900/50 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500/50 transition-all text-xs"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full h-11 items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-xs font-bold text-white shadow-lg shadow-indigo-600/20 hover:from-violet-700 hover:to-indigo-700 hover:shadow-indigo-600/30 transition-all disabled:opacity-50 mt-6"
            >
              {loading ? "Authenticating..." : "Sign In to Dashboard"}
            </button>
          </form>
        </div>

        {/* Demo Hint */}
        <div className="p-4 rounded-xl border border-white/5 bg-white/[0.01] text-[11px] text-zinc-500 text-center leading-relaxed">
          <p className="font-semibold text-zinc-400">Default Demo Credentials:</p>
          <p className="mt-1">
            Email: <span className="font-mono text-zinc-300 font-bold select-all">admin@premiumcloud.bd</span>
            <br />
            Password: <span className="font-mono text-zinc-300 font-bold select-all">admin123</span>
          </p>
        </div>
      </div>
    </div>
  );
}
