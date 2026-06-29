import React from "react";
import { redirect } from "next/navigation";
import { getProducts, isAdminAuthenticated } from "../../../lib/actions";
import AdminProductManager from "@/components/AdminProductManager";

export const revalidate = 0; // Disable caching to fetch real-time edits

export default async function AdminProductsPage() {
  const isAuth = await isAdminAuthenticated();
  if (!isAuth) {
    redirect("/admin/login");
  }

  const products = await getProducts();

  return <AdminProductManager initialProducts={products} />;
}
