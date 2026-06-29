"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "../../lib/CartContext";
import { createOrder } from "../../lib/actions";
import { ArrowLeft, Copy, Check, Info, CreditCard, ChevronRight, AlertCircle, ShoppingBag } from "lucide-react";

const MFS_DETAILS = {
  bKash: {
    number: "01712345678",
    type: "Personal (Send Money)",
    instructions: "বিকাশ অ্যাপ অথবা *২৪৭# ডায়াল করে Send Money করুন এই নম্বরে। সেন্ড মানি সম্পন্ন হলে নিচের ফর্মে আপনার বিকাশ নম্বর ও TrxID লিখুন।",
    color: "bg-pink-600/10 border-pink-500/20 text-pink-400 hover:bg-pink-600/20",
    activeColor: "bg-pink-600 border-pink-500 text-white shadow-lg shadow-pink-600/25",
    logoColor: "#e2136e"
  },
  Nagad: {
    number: "01812345678",
    type: "Personal (Send Money)",
    instructions: "নগদ অ্যাপ অথবা *১৬৭# ডায়াল করে Send Money করুন এই নম্বরে। সেন্ড মানি সম্পন্ন হলে নিচের ফর্মে আপনার নগদ নম্বর ও TrxID লিখুন।",
    color: "bg-orange-600/10 border-orange-500/20 text-orange-400 hover:bg-orange-600/20",
    activeColor: "bg-orange-600 border-orange-500 text-white shadow-lg shadow-orange-600/25",
    logoColor: "#f69220"
  },
  Rocket: {
    number: "01912345678",
    type: "Personal (Send Money)",
    instructions: "রকেট অ্যাপ অথবা *৩২২# ডায়াল করে Send Money করুন এই নম্বরে (১১ ডিজিট)। সেন্ড মানি সম্পন্ন হলে নিচের ফর্মে আপনার রকেট নম্বর ও TrxID লিখুন।",
    color: "bg-purple-600/10 border-purple-500/20 text-purple-400 hover:bg-purple-600/20",
    activeColor: "bg-purple-600 border-purple-500 text-white shadow-lg shadow-purple-600/25",
    logoColor: "#8c2d82"
  }
};

export default function CheckoutPage() {
  const { cartItems, cartSubtotal, clearCart } = useCart();
  const router = useRouter();

  // Customer Information State
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [facebookLink, setFacebookLink] = useState("");

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState<"bKash" | "Nagad" | "Rocket">("bKash");
  const [senderNumber, setSenderNumber] = useState("");
  const [transactionId, setTransactionId] = useState("");

  // UI States
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (cartItems.length === 0) {
      setFormError("Your shopping cart is empty!");
      return;
    }

    if (!customerName.trim() || !phone.trim() || !senderNumber.trim() || !transactionId.trim()) {
      setFormError("Please fill out all required fields marked with *");
      return;
    }

    // Validate phone number format (simple check)
    if (phone.length < 11 || senderNumber.length < 11) {
      setFormError("Please enter valid 11-digit Bangladeshi mobile numbers.");
      return;
    }

    setIsSubmitting(true);

    try {
      const orderProducts = cartItems.map((item) => ({
        productId: item.product._id!,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        image: item.product.image
      }));

      const res = await createOrder({
        customerName,
        phone,
        email: email || undefined,
        facebookLink: facebookLink || undefined,
        products: orderProducts,
        totalAmount: cartSubtotal,
        paymentMethod,
        senderNumber,
        transactionId
      });

      if (res.success && res.order) {
        clearCart();
        router.push(`/order-success/${res.order.orderId}`);
      } else {
        setFormError(res.error || "Something went wrong while placing the order.");
        setIsSubmitting(false);
      }
    } catch (err) {
      console.error("Checkout submission error:", err);
      setFormError("Server error. Please try again.");
      setIsSubmitting(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/5 border border-white/10 mb-6">
          <ShoppingBag className="h-8 w-8 text-zinc-500" />
        </div>
        <h2 className="text-2xl font-bold text-white">Your cart is empty</h2>
        <p className="mt-2 text-zinc-400 max-w-sm">
          Please add some premium subscription products to your cart before proceeding to checkout.
        </p>
        <Link
          href="/#products"
          className="mt-8 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-bold text-white hover:from-violet-700 hover:to-indigo-700 transition-all shadow-lg shadow-indigo-600/25"
        >
          <ArrowLeft className="h-4 w-4" />
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="py-28 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Navigation Breadcrumb */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-zinc-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Store
        </Link>

        <h1 className="text-3xl font-extrabold tracking-tight text-white mb-10">Checkout</h1>

        {formError && (
          <div className="mb-6 p-4 rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 flex items-center gap-3 text-sm">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <p>{formError}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column - Checkout Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-8">
            {/* Customer Details Card */}
            <div className="p-6 rounded-2xl glass space-y-6">
              <h2 className="text-lg font-bold border-b border-white/5 pb-4 text-white flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded bg-indigo-500/10 text-indigo-400 text-xs font-bold">1</span>
                Customer Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="fullname" className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullname"
                    required
                    placeholder="Enter your full name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-white/5 bg-zinc-900/50 text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500/50 transition-all text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    placeholder="e.g. 01712345678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-white/5 bg-zinc-900/50 text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500/50 transition-all text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Email Address <span className="text-zinc-600">(Optional)</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    placeholder="e.g. you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-white/5 bg-zinc-900/50 text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500/50 transition-all text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="facebook" className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Facebook Profile Link <span className="text-zinc-600">(Optional)</span>
                  </label>
                  <input
                    type="url"
                    id="facebook"
                    placeholder="e.g. https://facebook.com/username"
                    value={facebookLink}
                    onChange={(e) => setFacebookLink(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-white/5 bg-zinc-900/50 text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500/50 transition-all text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Payment Details Card */}
            <div className="p-6 rounded-2xl glass space-y-6">
              <h2 className="text-lg font-bold border-b border-white/5 pb-4 text-white flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded bg-indigo-500/10 text-indigo-400 text-xs font-bold">2</span>
                Payment Verification
              </h2>

              {/* Payment Methods Tabs */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Select Payment Method
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {(Object.keys(MFS_DETAILS) as Array<keyof typeof MFS_DETAILS>).map((method) => {
                    const isActive = paymentMethod === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`py-3.5 rounded-xl text-sm font-bold border flex flex-col sm:flex-row items-center justify-center gap-2 transition-all duration-300 ${
                          isActive
                            ? MFS_DETAILS[method].activeColor
                            : MFS_DETAILS[method].color
                        }`}
                      >
                        <CreditCard className="h-4 w-4" />
                        {method}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Instructions Panel */}
              <div className="rounded-xl border border-white/5 bg-zinc-900/60 p-5 space-y-4">
                <div className="flex items-start gap-3">
                  <Info className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wide">Instructions</h4>
                    <p className="text-xs text-zinc-300 leading-relaxed font-semibold">
                      {MFS_DETAILS[paymentMethod].instructions}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/5 pt-4">
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase block font-semibold">
                      {paymentMethod} {MFS_DETAILS[paymentMethod].type}
                    </span>
                    <span className="text-base sm:text-lg font-mono font-extrabold text-white">
                      {MFS_DETAILS[paymentMethod].number}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(MFS_DETAILS[paymentMethod].number)}
                    className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 text-xs font-semibold hover:bg-white/10 hover:text-white transition-all duration-300"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-zinc-400" />
                        Copy Number
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Transaction details form fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="senderNum" className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Sender {paymentMethod} Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="senderNum"
                    required
                    placeholder="Enter the number you paid from"
                    value={senderNumber}
                    onChange={(e) => setSenderNumber(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-white/5 bg-zinc-900/50 text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500/50 transition-all text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="trxid" className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Transaction ID (TrxID) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="trxid"
                    required
                    placeholder="e.g. A9B8C7D6E5"
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-white/5 bg-zinc-900/50 text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500/50 transition-all text-sm font-mono uppercase"
                  />
                </div>
              </div>
            </div>

            {/* Submit Order Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-600/25 hover:from-violet-700 hover:to-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Processing Order..." : `Place Order (Total: ৳${cartSubtotal})`}
            </button>
          </form>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl glass">
              <h2 className="text-lg font-bold border-b border-white/5 pb-4 mb-4 text-white">
                Order Summary
              </h2>

              <div className="divide-y divide-white/5 max-h-[320px] overflow-y-auto pr-2 no-scrollbar">
                {cartItems.map((item) => (
                  <div key={item.product._id} className="py-4 flex gap-4 first:pt-0 last:pb-0">
                    <div className="h-12 w-12 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center text-sm font-bold text-zinc-400 flex-shrink-0">
                      {item.product.name.charAt(0)}
                    </div>
                    <div className="flex-1 flex justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-zinc-200 line-clamp-1">{item.product.name}</h4>
                        <p className="text-xs text-zinc-500 mt-0.5">Quantity: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-bold text-indigo-400">৳{item.product.price * item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary Calculations */}
              <div className="border-t border-white/5 mt-6 pt-6 space-y-3">
                <div className="flex justify-between text-xs text-zinc-400">
                  <p>Subtotal</p>
                  <p className="font-semibold text-zinc-200">৳{cartSubtotal}</p>
                </div>
                <div className="flex justify-between text-xs text-zinc-400">
                  <p>Delivery Fee</p>
                  <p className="font-semibold text-emerald-400">FREE (Instant)</p>
                </div>
                <div className="flex justify-between border-t border-white/5 pt-4 text-base font-bold text-zinc-200">
                  <p>Total</p>
                  <p className="text-lg text-white">৳{cartSubtotal}</p>
                </div>
              </div>
            </div>

            {/* Safe Purchase Note */}
            <div className="p-5 rounded-2xl border border-white/5 bg-zinc-950/60 flex gap-4 text-xs leading-relaxed text-zinc-400">
              <Info className="h-5 w-5 text-indigo-400 shrink-0" />
              <p>
                This order uses manual verification. Please ensure that you have sent the money to the chosen payment number and submitted the exact sender mobile number and Transaction ID (TrxID) from your receipt message.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
