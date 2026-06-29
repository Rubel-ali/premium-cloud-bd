import React from "react";
import Link from "next/link";
import { getOrderById } from "../../../lib/actions";
import { CheckCircle2, Clock, Calendar, ArrowRight, User, Phone, Check, Mail } from "lucide-react";

interface SuccessPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function OrderSuccessPage({ params }: SuccessPageProps) {
  const { id } = await params;
  const order = await getOrderById(id);

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-500/10 border border-red-500/20 mb-6 text-red-400">
          <Clock className="h-8 w-8" />
        </div>
        <h2 className="text-2xl font-bold text-white">Order Not Found</h2>
        <p className="mt-2 text-zinc-400 max-w-sm">
          We couldn't find an order with ID <span className="font-mono text-zinc-200">{id}</span>.
        </p>
        <Link
          href="/"
          className="mt-8 flex items-center justify-center gap-2 rounded-xl bg-white text-zinc-950 px-6 py-3 text-sm font-bold hover:bg-zinc-200 transition-all"
        >
          Return to Store
        </Link>
      </div>
    );
  }

  // Format date safely
  const orderDate = order.createdAt
    ? new Date(order.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

  return (
    <div className="py-28 relative">
      {/* Visual background lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-emerald-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Success Card Header */}
        <div className="text-center space-y-4 mb-10">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-2">
            <CheckCircle2 className="h-10 w-10 animate-bounce" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Order Placed Successfully!</h1>
          <p className="text-zinc-400 text-sm max-w-md mx-auto leading-relaxed">
            Thank you. Your payment is awaiting manual verification. We will check it and contact you shortly.
          </p>
        </div>

        {/* Status indicator bar */}
        <div className="rounded-2xl border border-white/5 bg-zinc-900/40 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Clock className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] text-zinc-500 uppercase block font-semibold">Payment Status</span>
              <span className="text-sm font-bold text-zinc-200">{order.paymentStatus}</span>
            </div>
          </div>

          <div className="text-center sm:text-right">
            <span className="text-[10px] text-zinc-500 uppercase block font-semibold">Order ID</span>
            <span className="text-base font-mono font-extrabold text-indigo-400">{order.orderId}</span>
          </div>
        </div>

        {/* Order Details Details */}
        <div className="p-6 rounded-2xl glass space-y-6 mb-8">
          <h2 className="text-base font-bold border-b border-white/5 pb-4 text-white">Order Summary</h2>

          {/* Items */}
          <div className="divide-y divide-white/5">
            {order.products.map((prod, idx) => (
              <div key={idx} className="py-3 flex justify-between items-center first:pt-0 last:pb-0">
                <div>
                  <h4 className="text-sm font-bold text-zinc-200">{prod.name}</h4>
                  <p className="text-xs text-zinc-500 mt-0.5">Quantity: {prod.quantity}</p>
                </div>
                <span className="text-sm font-bold text-indigo-400">৳{prod.price * prod.quantity}</span>
              </div>
            ))}
          </div>

          {/* Pricing Totals */}
          <div className="border-t border-white/5 pt-4 space-y-2.5">
            <div className="flex justify-between text-xs text-zinc-400">
              <p>Payment Method</p>
              <p className="font-semibold text-zinc-300">{order.paymentMethod}</p>
            </div>
            <div className="flex justify-between text-xs text-zinc-400">
              <p>Sender Number</p>
              <p className="font-semibold text-zinc-300">{order.senderNumber}</p>
            </div>
            <div className="flex justify-between text-xs text-zinc-400">
              <p>Transaction ID (TrxID)</p>
              <p className="font-mono font-semibold text-zinc-300 uppercase">{order.transactionId}</p>
            </div>
            {orderDate && (
              <div className="flex justify-between text-xs text-zinc-400">
                <p>Order Date</p>
                <p className="font-semibold text-zinc-300">{orderDate}</p>
              </div>
            )}
            <div className="flex justify-between border-t border-white/5 pt-4 text-base font-bold text-zinc-200">
              <p>Total Paid</p>
              <p className="text-lg text-white">৳{order.totalAmount}</p>
            </div>
          </div>
        </div>

        {/* Customer Information Summary */}
        <div className="p-6 rounded-2xl border border-white/5 bg-zinc-950/60 space-y-4 mb-10">
          <h3 className="text-sm font-bold text-zinc-300 uppercase tracking-wider">Customer Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="flex items-center gap-2.5 text-zinc-400">
              <User className="h-4 w-4 text-indigo-400 shrink-0" />
              <span>Name: <strong className="text-zinc-200">{order.customerName}</strong></span>
            </div>
            <div className="flex items-center gap-2.5 text-zinc-400">
              <Phone className="h-4 w-4 text-indigo-400 shrink-0" />
              <span>Mobile: <strong className="text-zinc-200">{order.phone}</strong></span>
            </div>
            {order.email && (
              <div className="flex items-center gap-2.5 text-zinc-400">
                <Mail className="h-4 w-4 text-indigo-400 shrink-0" />
                <span>Email: <strong className="text-zinc-200">{order.email}</strong></span>
              </div>
            )}
            {order.facebookLink && (
              <div className="flex items-center gap-2.5 text-zinc-400">
                <svg className="h-4 w-4 text-indigo-400 shrink-0 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                </svg>
                <span className="truncate">FB Profile: <strong className="text-zinc-200">{order.facebookLink}</strong></span>
              </div>
            )}
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="flex w-full sm:w-auto h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-8 text-sm font-bold text-white shadow-lg shadow-indigo-600/25 hover:from-violet-700 hover:to-indigo-700 transition-all duration-300"
          >
            Continue Shopping
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full sm:w-auto h-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-8 text-sm font-bold text-zinc-300 hover:text-white hover:bg-white/10 transition-all duration-300"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
}
