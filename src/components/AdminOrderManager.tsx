"use client";

import React, { useState, useMemo } from "react";
import { IOrder } from "../lib/models";
import { updateOrderStatus, deleteOrder } from "../lib/actions";
import { Search, Eye, Trash2, X, Check, XCircle, AlertCircle, Copy, ExternalLink, Calendar, Phone, User, Mail, ShieldAlert } from "lucide-react";

interface AdminOrderManagerProps {
  initialOrders: IOrder[];
}

const TABS = ["All", "Pending Verification", "Paid", "Completed", "Cancelled"];

export default function AdminOrderManager({ initialOrders }: AdminOrderManagerProps) {
  const [orders, setOrders] = useState<IOrder[]>(initialOrders);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTab, setSelectedTab] = useState("All");

  // Modal State
  const [selectedOrder, setSelectedOrder] = useState<IOrder | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [copiedText, setCopiedText] = useState("");

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(""), 2000);
  };

  // Filter orders by tab and search query
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesTab =
        selectedTab === "All" || order.paymentStatus.toLowerCase() === selectedTab.toLowerCase();
      const matchesSearch =
        order.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.phone.includes(searchQuery) ||
        order.transactionId.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [orders, selectedTab, searchQuery]);

  // Update Status Handlers
  const handleUpdateStatus = async (
    id: string,
    update: { paymentStatus?: IOrder["paymentStatus"]; orderStatus?: IOrder["orderStatus"] }
  ) => {
    try {
      const res = await updateOrderStatus(id, update);
      if (res.success && res.order) {
        // Update local list
        setOrders(orders.map((o) => (o._id === id ? res.order! : o)));
        // Update selected order details in modal if open
        if (selectedOrder && selectedOrder._id === id) {
          setSelectedOrder(res.order);
        }
      } else {
        alert(res.error || "Failed to update order status.");
      }
    } catch (err) {
      alert("An error occurred. Please try again.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this order? This cannot be undone.")) return;

    try {
      const res = await deleteOrder(id);
      if (res.success) {
        setOrders(orders.filter((o) => o._id !== id));
        setIsDetailOpen(false);
        setSelectedOrder(null);
      } else {
        alert(res.error || "Failed to delete order.");
      }
    } catch (err) {
      alert("An error occurred. Please try again.");
    }
  };

  // Helper colors
  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Pending Verification":
        return "text-amber-400 bg-amber-500/10 border-amber-500/20";
      case "Paid":
        return "text-blue-400 bg-blue-500/10 border-blue-500/20";
      case "Completed":
        return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
      case "Cancelled":
        return "text-red-400 bg-red-500/10 border-red-500/20";
      default:
        return "text-zinc-400 bg-zinc-500/10 border-zinc-500/20";
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-white">Order Management</h1>
        <p className="text-xs text-zinc-400 mt-1">Verify manual payments, view subscriber detail requests, and change statuses.</p>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
        {/* Search */}
        <div className="relative w-full md:max-w-md">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
            <Search className="h-4.5 w-4.5" />
          </span>
          <input
            type="text"
            placeholder="Search by Order ID, Name, Phone, or TrxID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-white/5 bg-zinc-900/50 text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500/50 transition-all text-xs"
          />
        </div>

        {/* Tab filters */}
        <div className="flex gap-1.5 overflow-x-auto pb-2 md:pb-0 no-scrollbar max-w-full justify-start">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`whitespace-nowrap px-3.5 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider border transition-all ${
                selectedTab === tab
                  ? "bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/10"
                  : "border-white/5 bg-zinc-900/40 text-zinc-400 hover:text-white hover:bg-zinc-900/85"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="p-6 rounded-2xl glass">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-12 text-zinc-500 text-xs">
            No orders match your filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-white/5 text-zinc-500 uppercase font-bold tracking-wider">
                  <th className="pb-3 pr-4">Order ID</th>
                  <th className="pb-3 px-4">Customer</th>
                  <th className="pb-3 px-4">Phone</th>
                  <th className="pb-3 px-4">Total Price</th>
                  <th className="pb-3 px-4">Payment Method</th>
                  <th className="pb-3 px-4">TrxID</th>
                  <th className="pb-3 px-4">Status</th>
                  <th className="pb-3 pl-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-zinc-300 font-medium">
                {filteredOrders.map((order) => (
                  <tr key={order._id} className="hover:bg-white/[0.01] transition-colors">
                    {/* Order ID */}
                    <td className="py-3.5 pr-4 font-mono font-bold text-indigo-400">{order.orderId}</td>

                    {/* Customer */}
                    <td className="py-3.5 px-4 font-bold text-zinc-100">{order.customerName}</td>

                    {/* Phone */}
                    <td className="py-3.5 px-4">{order.phone}</td>

                    {/* Total Price */}
                    <td className="py-3.5 px-4 text-white font-bold">৳{order.totalAmount}</td>

                    {/* Method */}
                    <td className="py-3.5 px-4">{order.paymentMethod}</td>

                    {/* TrxID */}
                    <td className="py-3.5 px-4 font-mono uppercase text-zinc-400 select-all">{order.transactionId}</td>

                    {/* Status badge */}
                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getStatusStyle(order.paymentStatus)}`}>
                        {order.paymentStatus}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 pl-4 text-right">
                      <button
                        onClick={() => {
                          setSelectedOrder(order);
                          setIsDetailOpen(true);
                        }}
                        className="h-8 w-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                        title="View Details"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* --- ORDER DETAILS MODAL --- */}
      {isDetailOpen && selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsDetailOpen(false)} />
          <div className="relative w-full max-w-2xl rounded-2xl border border-white/10 bg-zinc-900 p-6 shadow-2xl animate-fadeIn text-left text-white max-h-[90vh] overflow-y-auto no-scrollbar">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-5">
              <div>
                <h3 className="text-base font-bold flex items-center gap-2">
                  <ShieldAlert className="h-5 w-5 text-indigo-400" />
                  Order Details: <span className="font-mono text-indigo-400">{selectedOrder.orderId}</span>
                </h3>
                <span className="text-[10px] text-zinc-500 mt-1 block flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {selectedOrder.createdAt ? new Date(selectedOrder.createdAt).toLocaleString() : ""}
                </span>
              </div>
              <button
                onClick={() => setIsDetailOpen(false)}
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/5 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Customer Info Card */}
              <div className="p-4 rounded-xl border border-white/5 bg-zinc-950/40 space-y-3.5">
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wide">Customer Details</h4>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-zinc-300">
                    <User className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
                    <span>Name: <strong>{selectedOrder.customerName}</strong></span>
                  </div>
                  <div className="flex items-center gap-2 text-zinc-300">
                    <Phone className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
                    <span>Phone: <strong className="select-all">{selectedOrder.phone}</strong></span>
                  </div>
                  {selectedOrder.email && (
                    <div className="flex items-center gap-2 text-zinc-300">
                      <Mail className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
                      <span>Email: <strong className="select-all">{selectedOrder.email}</strong></span>
                    </div>
                  )}
                  {selectedOrder.facebookLink && (
                    <a
                      href={selectedOrder.facebookLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-indigo-400 hover:underline"
                    >
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                      <span>Facebook Profile</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Payment Verification Card */}
              <div className="p-4 rounded-xl border border-white/5 bg-zinc-950/40 space-y-3.5">
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wide">Payment Details</h4>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between text-zinc-300">
                    <span>Payment Method:</span>
                    <strong className="text-white">{selectedOrder.paymentMethod}</strong>
                  </div>
                  <div className="flex items-center justify-between text-zinc-300">
                    <span>Sender Mobile:</span>
                    <div className="flex items-center gap-1.5">
                      <strong className="select-all">{selectedOrder.senderNumber}</strong>
                      <button
                        onClick={() => handleCopy(selectedOrder.senderNumber, "sender")}
                        className="text-zinc-500 hover:text-white"
                      >
                        {copiedText === "sender" ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-zinc-300">
                    <span>Transaction ID:</span>
                    <div className="flex items-center gap-1.5">
                      <strong className="font-mono text-zinc-100 uppercase select-all">{selectedOrder.transactionId}</strong>
                      <button
                        onClick={() => handleCopy(selectedOrder.transactionId, "trx")}
                        className="text-zinc-500 hover:text-white"
                      >
                        {copiedText === "trx" ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-zinc-300 border-t border-white/5 pt-2 mt-2">
                    <span>Current Status:</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getStatusStyle(selectedOrder.paymentStatus)}`}>
                      {selectedOrder.paymentStatus}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Products List Card */}
            <div className="p-4 rounded-xl border border-white/5 bg-zinc-950/40 space-y-3 mb-6">
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wide">Ordered Products</h4>
              <div className="divide-y divide-white/5 text-xs text-zinc-300">
                {selectedOrder.products.map((p, idx) => (
                  <div key={idx} className="py-2.5 flex justify-between items-center first:pt-0 last:pb-0">
                    <div>
                      <span className="font-bold text-zinc-100">{p.name}</span>
                      <span className="text-zinc-500 block">Price: ৳{p.price}</span>
                    </div>
                    <div className="text-right">
                      <span className="block font-semibold">Qty: {p.quantity}</span>
                      <span className="text-indigo-400 font-bold">৳{p.price * p.quantity}</span>
                    </div>
                  </div>
                ))}
                <div className="pt-3 border-t border-white/5 flex justify-between items-center text-sm font-bold text-white">
                  <span>Grand Total</span>
                  <span className="text-indigo-400 text-base">৳{selectedOrder.totalAmount}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons Footer */}
            <div className="flex flex-wrap gap-2.5 border-t border-white/5 pt-4 justify-between">
              {/* Delete trigger */}
              <button
                onClick={() => handleDelete(selectedOrder._id!)}
                className="h-10 px-4 rounded-xl border border-red-500/20 bg-red-500/5 text-red-400 text-xs font-bold hover:bg-red-500/10 transition-colors flex items-center gap-1.5"
              >
                <Trash2 className="h-4 w-4" />
                Delete Order
              </button>

              {/* Status change actions */}
              <div className="flex gap-2">
                {selectedOrder.paymentStatus === "Pending Verification" && (
                  <button
                    onClick={() => handleUpdateStatus(selectedOrder._id!, { paymentStatus: "Paid" })}
                    className="h-10 px-4 rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400 text-xs font-bold hover:bg-blue-500/20 transition-all flex items-center gap-1"
                  >
                    <Check className="h-4 w-4" />
                    Mark as Paid
                  </button>
                )}

                {selectedOrder.orderStatus !== "Completed" && (
                  <button
                    onClick={() =>
                      handleUpdateStatus(selectedOrder._id!, {
                        paymentStatus: "Completed",
                        orderStatus: "Completed"
                      })
                    }
                    className="h-10 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-bold hover:from-emerald-700 hover:to-teal-700 shadow-md shadow-emerald-600/10 transition-all flex items-center gap-1"
                  >
                    <Check className="h-4 w-4" />
                    Complete Order
                  </button>
                )}

                {selectedOrder.orderStatus !== "Cancelled" && (
                  <button
                    onClick={() =>
                      handleUpdateStatus(selectedOrder._id!, {
                        paymentStatus: "Cancelled",
                        orderStatus: "Cancelled"
                      })
                    }
                    className="h-10 px-4 rounded-xl border border-white/10 bg-white/5 text-zinc-400 text-xs font-semibold hover:bg-white/10 hover:text-white transition-all flex items-center gap-1"
                  >
                    <XCircle className="h-4 w-4" />
                    Cancel Order
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
