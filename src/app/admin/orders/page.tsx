import React from "react";
import { redirect } from "next/navigation";
import { getOrders, isAdminAuthenticated } from "@/lib/actions"
import AdminOrderManager from "@/components/AdminOrderManager";

export const revalidate = 0; // Disable cache to fetch real-time orders

export default async function AdminOrdersPage() {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    redirect("/admin/login");
  }

  const orders = await getOrders();

  return <AdminOrderManager initialOrders={orders} />;
}
