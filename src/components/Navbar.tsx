"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "../lib/CartContext";
import { ShoppingBag, X, Plus, Minus, Trash2, Menu, ShieldCheck } from "lucide-react";

export default function Navbar() {
  const { cartItems, cartCount, cartSubtotal, updateQuantity, removeFromCart } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isAdminPage = pathname.startsWith("/admin");

  // Prevent background scroll when cart or mobile menu is open
  React.useEffect(() => {
    if (isCartOpen || isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isCartOpen, isMobileMenuOpen]);

  if (isAdminPage) {
    return null; // The admin layout will render its own sidebar/navbar
  }

  return (
    <>
      {/* Floating Navbar */}
      <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-black/60 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white font-bold text-lg shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform duration-300">
              P
            </span>
            <span className="text-xl font-bold tracking-tight text-white group-hover:text-indigo-400 transition-colors duration-300">
              Premium<span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">Cloud BD</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <Link href="/#products" className="hover:text-white transition-colors">Products</Link>
            <Link href="/#why-choose-us" className="hover:text-white transition-colors">Why Us</Link>
            <Link href="/#how-it-works" className="hover:text-white transition-colors">How It Works</Link>
            <Link href="/#faq" className="hover:text-white transition-colors">FAQs</Link>
            <Link href="/#contact" className="hover:text-white transition-colors">Contact</Link>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 hover:text-white hover:bg-white/10 transition-all duration-300 focus:outline-none"
              aria-label="Open Cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-violet-600 text-[10px] font-bold text-white ring-2 ring-black animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Admin Login Shortcut */}
            <Link
              href="/admin"
              className="hidden sm:flex h-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-4 text-xs font-semibold tracking-wide text-zinc-400 hover:text-white hover:bg-white/10 transition-all duration-300"
              title="Admin Panel"
            >
              <ShieldCheck className="mr-1.5 h-4 w-4 text-indigo-400" />
              Admin
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 hover:text-white md:hidden"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-white/5 bg-black/95 px-4 py-4 space-y-3 animate-fadeIn">
            <Link
              href="/#products"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-base font-semibold text-zinc-300 hover:bg-white/5 hover:text-white"
            >
              Products
            </Link>
            <Link
              href="/#why-choose-us"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-base font-semibold text-zinc-300 hover:bg-white/5 hover:text-white"
            >
              Why Us
            </Link>
            <Link
              href="/#how-it-works"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-base font-semibold text-zinc-300 hover:bg-white/5 hover:text-white"
            >
              How It Works
            </Link>
            <Link
              href="/#faq"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-base font-semibold text-zinc-300 hover:bg-white/5 hover:text-white"
            >
              FAQs
            </Link>
            <Link
              href="/#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-base font-semibold text-zinc-300 hover:bg-white/5 hover:text-white"
            >
              Contact
            </Link>
            <Link
              href="/admin"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center rounded-lg px-3 py-2 text-base font-semibold text-indigo-400 hover:bg-white/5"
            >
              <ShieldCheck className="mr-2 h-5 w-5" />
              Admin Portal
            </Link>
          </div>
        )}
      </header>

      {/* Cart Sidebar Drawer Overlay */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
            onClick={() => setIsCartOpen(false)}
          />

          {/* Drawer Container */}
          <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
            <div className="w-screen max-w-md transform bg-zinc-950 border-l border-white/5 text-white shadow-2xl transition-all duration-300 ease-in-out">
              <div className="flex h-full flex-col justify-between">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/5 p-6">
                  <h2 className="text-lg font-bold flex items-center gap-2 text-white">
                    <ShoppingBag className="h-5 w-5 text-indigo-400" />
                    Shopping Cart ({cartCount})
                  </h2>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/5 hover:text-white transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Cart Items List */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {cartItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center py-20">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/5 border border-white/10 mb-4">
                        <ShoppingBag className="h-8 w-8 text-zinc-500" />
                      </div>
                      <h3 className="text-base font-semibold text-zinc-300">Your cart is empty</h3>
                      <p className="mt-1 text-sm text-zinc-500 max-w-[240px]">
                        Add premium software subscriptions and AI tools to get started.
                      </p>
                      <button
                        onClick={() => setIsCartOpen(false)}
                        className="mt-6 rounded-xl bg-violet-600 px-6 py-2.5 text-sm font-semibold hover:bg-violet-700 transition-colors shadow-lg shadow-violet-600/20"
                      >
                        Browse Products
                      </button>
                    </div>
                  ) : (
                    cartItems.map((item) => (
                      <div key={item.product._id} className="flex gap-4 border-b border-white/5 pb-6 last:border-0 last:pb-0">
                        {/* Image Placeholder or Actual Image */}
                        <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center text-xl font-bold bg-gradient-to-tr from-violet-950 to-zinc-900 text-zinc-300">
                          {item.product.image ? (
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              className="h-full w-full object-cover"
                              onError={(e) => {
                                // Fallback if image fails to load
                                (e.target as HTMLElement).style.display = 'none';
                              }}
                            />
                          ) : (
                            item.product.name.charAt(0)
                          )}
                        </div>

                        {/* Details */}
                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <div className="flex justify-between text-sm font-semibold">
                              <h4 className="text-zinc-200 line-clamp-1">{item.product.name}</h4>
                              <p className="text-indigo-400 font-bold ml-4">৳{item.product.price * item.quantity}</p>
                            </div>
                            <p className="mt-0.5 text-xs text-zinc-500">{item.product.category}</p>
                          </div>

                          <div className="flex items-center justify-between mt-2">
                            {/* Quantity Controls */}
                            <div className="flex items-center rounded-lg border border-white/10 bg-zinc-900/50">
                              <button
                                onClick={() => updateQuantity(item.product._id!, item.quantity - 1)}
                                className="p-1 px-2 text-zinc-400 hover:text-white"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="text-xs font-semibold px-2 text-zinc-200">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.product._id!, item.quantity + 1)}
                                className="p-1 px-2 text-zinc-400 hover:text-white"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            {/* Remove button */}
                            <button
                              onClick={() => removeFromCart(item.product._id!)}
                              className="text-zinc-500 hover:text-red-400 transition-colors duration-200"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Footer Subtotal & Checkout */}
                {cartItems.length > 0 && (
                  <div className="border-t border-white/5 p-6 bg-zinc-950/80 backdrop-blur-md">
                    <div className="flex justify-between text-base font-semibold text-zinc-300 mb-6">
                      <p>Subtotal</p>
                      <p className="text-xl font-bold text-white">৳{cartSubtotal}</p>
                    </div>

                    <Link
                      href="/checkout"
                      onClick={() => setIsCartOpen(false)}
                      className="flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/25 hover:from-violet-700 hover:to-indigo-700 hover:shadow-indigo-600/35 transition-all duration-300"
                    >
                      Proceed to Checkout
                    </Link>

                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="mt-3 w-full text-center text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
                    >
                      Continue Shopping
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
