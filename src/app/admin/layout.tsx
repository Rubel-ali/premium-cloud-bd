"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { logoutAdmin } from "../../lib/actions";
import {
  LayoutDashboard,
  ShoppingBag,
  ShoppingCart,
  LogOut,
  Menu,
  X,
  ShieldCheck,
} from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const isLoginPage = pathname === "/admin/login";

  const handleLogout = async () => {
    await logoutAdmin();
    router.push("/admin/login");
    router.refresh();
  };

  // Navigation Links
  const navItems = [
    {
      name: "Overview",
      href: "/admin",
      icon: <LayoutDashboard className="h-4 w-4" />,
      exact: true
    },
    {
      name: "Products",
      href: "/admin/products",
      icon: <ShoppingBag className="h-4 w-4" />,
      exact: false
    },
    {
      name: "Orders",
      href: "/admin/orders",
      icon: <ShoppingCart className="h-4 w-4" />,
      exact: false
    }
  ];

  const checkActive = (item: typeof navItems[0]) => {
    if (item.exact) {
      return pathname === item.href;
    }
    return pathname.startsWith(item.href) && pathname !== "/admin/login";
  };

  // If login page, don't show the layout header or sidebar
  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-zinc-950 text-white">
      {/* 1. DESKTOP SIDEBAR */}
      <aside className="hidden md:flex md:w-64 md:flex-col border-r border-white/5 bg-zinc-900/40 backdrop-blur-md">
        <div className="flex h-16 items-center px-6 border-b border-white/5">
          <Link href="/admin" className="flex items-center gap-2 group">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-violet-600 to-indigo-600 text-white font-bold text-sm shadow">
              P
            </span>
            <span className="text-sm font-bold tracking-tight text-white">
              PremiumCloud <span className="text-indigo-400">Admin</span>
            </span>
          </Link>
        </div>

        {/* Sidebar Nav */}
        <nav className="flex-1 px-4 py-6 space-y-1.5">
          {navItems.map((item) => {
            const active = checkActive(item);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 ${
                  active
                    ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-indigo-600/10 scale-[1.02]"
                    : "text-zinc-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.icon}
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer Logout */}
        <div className="p-4 border-t border-white/5">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold text-zinc-400 hover:text-red-400 hover:bg-red-500/5 transition-all duration-200"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* 2. MOBILE SIDEBAR OVERLAY */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsSidebarOpen(false)}
          />

          {/* Sidebar Drawer */}
          <div className="relative flex w-full max-w-xs flex-1 flex-col bg-zinc-900 border-r border-white/5 text-white animate-slideIn">
            <div className="flex h-16 items-center justify-between px-6 border-b border-white/5">
              <span className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded bg-gradient-to-tr from-violet-600 to-indigo-600 text-white font-bold text-xs shadow">
                  P
                </span>
                PremiumCloud Admin
              </span>
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/5 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 px-4 py-6 space-y-1.5">
              {navItems.map((item) => {
                const active = checkActive(item);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsSidebarOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                      active
                        ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white"
                        : "text-zinc-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {item.icon}
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 border-t border-white/5">
              <button
                onClick={() => {
                  setIsSidebarOpen(false);
                  handleLogout();
                }}
                className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold text-zinc-400 hover:text-red-400 hover:bg-red-500/5 transition-all"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. MAIN WORK AREA */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        {/* Header bar */}
        <header className="flex h-16 items-center justify-between px-6 border-b border-white/5 bg-zinc-950/40 sticky top-0 z-30 backdrop-blur-md">
          {/* Sidebar Toggle for Mobile */}
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 hover:text-white"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Quick links / Title */}
          <div className="hidden md:flex items-center gap-2 text-zinc-500 text-xs font-semibold">
            <span>Admin</span>
            <span>/</span>
            <span className="text-zinc-300 capitalize">{pathname.split("/")[2] || "Overview"}</span>
          </div>

          {/* View Website Link */}
          <Link
            href="/"
            className="flex h-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-4 text-xs font-semibold text-zinc-400 hover:text-white hover:bg-white/10 transition-all duration-300"
          >
            Storefront
          </Link>
        </header>

        {/* Content body */}
        <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto animate-fadeIn">
          {children}
        </main>
      </div>
    </div>
  );
}
