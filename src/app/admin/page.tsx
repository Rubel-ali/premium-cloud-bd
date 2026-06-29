import React from "react";
import { redirect } from "next/navigation";
import { getDashboardStats, isAdminAuthenticated } from "../../lib/actions";
import {
  ShoppingBag,
  ShoppingCart,
  Clock,
  TrendingUp,
  User,
  Plus,
  ArrowRight,
  ShieldCheck
} from "lucide-react";
import Link from "next/link";

export const revalidate = 0; // Ensure data is up to date

export default async function AdminDashboardPage() {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    redirect("/admin/login");
  }

  const stats = await getDashboardStats();

  if (!stats) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
        <ShieldCheck className="h-12 w-12 text-zinc-600 mb-4 animate-pulse" />
        <h3 className="text-lg font-semibold text-zinc-300">Failed to load statistics</h3>
        <p className="text-zinc-500 text-xs mt-1">Please refresh the page to reload dashboard data.</p>
      </div>
    );
  }

  const metricCards = [
    {
      title: "Total Revenue",
      value: `৳${stats.totalRevenue}`,
      description: "From completed orders",
      icon: <TrendingUp className="h-5 w-5 text-emerald-400" />,
      bgColor: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
    },
    {
      title: "Pending Orders",
      value: stats.pendingOrders,
      description: "Awaiting verification",
      icon: <Clock className="h-5 w-5 text-amber-400" />,
      bgColor: "bg-amber-500/10 border-amber-500/20 text-amber-400"
    },
    {
      title: "Total Orders",
      value: stats.totalOrders,
      description: "All historical orders",
      icon: <ShoppingCart className="h-5 w-5 text-indigo-400" />,
      bgColor: "bg-indigo-500/10 border-indigo-500/20 text-indigo-400"
    },
    {
      title: "Active Products",
      value: stats.totalProducts,
      description: "Listed in store",
      icon: <ShoppingBag className="h-5 w-5 text-cyan-400" />,
      bgColor: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400"
    }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">Dashboard Overview</h1>
          <p className="text-xs text-zinc-400 mt-1">Real-time metrics, product details, and payment verifications.</p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/admin/products"
            className="flex h-10 items-center justify-center gap-1.5 rounded-xl bg-white text-zinc-950 px-4 text-xs font-bold hover:bg-zinc-200 transition-all duration-300"
          >
            <Plus className="h-4 w-4" />
            Add Product
          </Link>
          <Link
            href="/admin/orders"
            className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 text-xs font-bold hover:bg-white/10 hover:text-white transition-all duration-300"
          >
            Verify Orders
            <ArrowRight className="h-4 w-4 text-indigo-400" />
          </Link>
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {metricCards.map((card, idx) => (
          <div key={idx} className="p-6 rounded-2xl glass flex items-center justify-between">
            <div className="space-y-2">
              <span className="text-xs text-zinc-400 font-semibold block">{card.title}</span>
              <span className="text-2xl font-extrabold text-white block">{card.value}</span>
              <span className="text-[10px] text-zinc-500 block">{card.description}</span>
            </div>
            <div className={`h-11 w-11 rounded-xl flex items-center justify-center border ${card.bgColor}`}>
              {card.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity Section */}
      <div className="p-6 rounded-2xl glass space-y-6">
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <h2 className="text-base font-bold text-white">Recent Orders</h2>
          <Link
            href="/admin/orders"
            className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1"
          >
            View All
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        {stats.recentOrders.length === 0 ? (
          <div className="text-center py-12 text-zinc-500 text-xs">
            No orders placed yet. Product sales will show up here.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-white/5 text-zinc-500 uppercase font-bold tracking-wider">
                  <th className="pb-3 pr-4">Order ID</th>
                  <th className="pb-3 px-4">Customer</th>
                  <th className="pb-3 px-4">Total Amount</th>
                  <th className="pb-3 px-4">Method</th>
                  <th className="pb-3 px-4">Payment Status</th>
                  <th className="pb-3 pl-4 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-zinc-300 font-medium">
                {stats.recentOrders.map((order) => {
                  const statusColors = {
                    "Pending Verification": "text-amber-400 bg-amber-500/10 border-amber-500/20",
                    Paid: "text-blue-400 bg-blue-500/10 border-blue-500/20",
                    Completed: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
                    Cancelled: "text-red-400 bg-red-500/10 border-red-500/20",
                  };

                  return (
                    <tr key={order._id} className="hover:bg-white/[0.01] transition-colors">
                      <td className="py-3.5 pr-4 font-mono font-bold text-indigo-400">{order.orderId}</td>
                      <td className="py-3.5 px-4 font-bold text-zinc-100">{order.customerName}</td>
                      <td className="py-3.5 px-4 text-zinc-100">৳{order.totalAmount}</td>
                      <td className="py-3.5 px-4">{order.paymentMethod}</td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${statusColors[order.paymentStatus]}`}>
                          {order.paymentStatus}
                        </span>
                      </td>
                      <td className="py-3.5 pl-4 text-right text-zinc-500">
                        {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : ""}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
