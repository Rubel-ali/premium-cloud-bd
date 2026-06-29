"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import bcrypt from "bcryptjs";
import { dbService } from "./db";
import { IProduct, IOrder, IAdmin } from "./models";

// Helper to check if admin is logged in
export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const adminSession = cookieStore.get("admin_session")?.value;
  if (!adminSession) return false;

  // Verify the admin exists in the database
  const admin = await dbService.admins.findOne({ email: adminSession });
  return !!admin;
}

// --- Admin Authentication Actions ---

export async function loginAdmin(email: string, password: string): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await dbService.admins.findOne({ email });
    if (!admin || !admin.password) {
      return { success: false, error: "Invalid email or password." };
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return { success: false, error: "Invalid email or password." };
    }

    // Set cookie
    const cookieStore = await cookies();
    cookieStore.set("admin_session", admin.email, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 1 week
      sameSite: "strict",
    });

    return { success: true };
  } catch (err: any) {
    console.error("Login error:", err);
    return { success: false, error: "An unexpected error occurred. Please try again." };
  }
}

export async function logoutAdmin(): Promise<{ success: boolean }> {
  const cookieStore = await cookies();
  cookieStore.delete("admin_session");
  return { success: true };
}

// --- Product Actions ---

export async function getProducts(filter: Partial<IProduct> = {}): Promise<IProduct[]> {
  return await dbService.products.find(filter);
}

export async function getProductBySlug(slug: string): Promise<IProduct | null> {
  const list = await dbService.products.find({ slug });
  return list.length > 0 ? list[0] : null;
}

export async function addProduct(data: Omit<IProduct, "_id">): Promise<{ success: boolean; product?: IProduct; error?: string }> {
  const auth = await isAdminAuthenticated();
  if (!auth) return { success: false, error: "Unauthorized" };

  try {
    const product = await dbService.products.create(data);
    revalidatePath("/");
    revalidatePath("/admin/products");
    return { success: true, product };
  } catch (err: any) {
    console.error("Add product error:", err);
    return { success: false, error: "Failed to add product." };
  }
}

export async function updateProduct(id: string, data: Partial<IProduct>): Promise<{ success: boolean; product?: IProduct; error?: string }> {
  const auth = await isAdminAuthenticated();
  if (!auth) return { success: false, error: "Unauthorized" };

  try {
    const product = await dbService.products.findByIdAndUpdate(id, data);
    revalidatePath("/");
    revalidatePath("/admin/products");
    return { success: true, product: product || undefined };
  } catch (err: any) {
    console.error("Update product error:", err);
    return { success: false, error: "Failed to update product." };
  }
}

export async function deleteProduct(id: string): Promise<{ success: boolean; error?: string }> {
  const auth = await isAdminAuthenticated();
  if (!auth) return { success: false, error: "Unauthorized" };

  try {
    const res = await dbService.products.findByIdAndDelete(id);
    revalidatePath("/");
    revalidatePath("/admin/products");
    return { success: res };
  } catch (err: any) {
    console.error("Delete product error:", err);
    return { success: false, error: "Failed to delete product." };
  }
}

// --- Order Actions ---

export async function createOrder(data: Omit<IOrder, "_id" | "orderId" | "paymentStatus" | "orderStatus" | "createdAt">): Promise<{ success: boolean; order?: IOrder; error?: string }> {
  try {
    // Generate order ID like PCB-123456 (random 6 digits)
    const randomDigits = Math.floor(100000 + Math.random() * 900000);
    const orderId = `PCB-${randomDigits}`;

    const newOrder = await dbService.orders.create({
      ...data,
      orderId,
      paymentStatus: "Pending Verification",
      orderStatus: "Pending",
    });

    revalidatePath("/admin/orders");
    return { success: true, order: newOrder };
  } catch (err: any) {
    console.error("Create order error:", err);
    return { success: false, error: "Failed to place order. Please try again." };
  }
}

export async function getOrders(filter: Partial<IOrder> = {}): Promise<IOrder[]> {
  const auth = await isAdminAuthenticated();
  if (!auth) return [];
  return await dbService.orders.find(filter);
}

export async function getOrderById(id: string): Promise<IOrder | null> {
  // Let this be accessible by customer for checkout/success page
  return await dbService.orders.findById(id);
}

export async function updateOrderStatus(
  id: string,
  update: { paymentStatus?: IOrder["paymentStatus"]; orderStatus?: IOrder["orderStatus"] }
): Promise<{ success: boolean; order?: IOrder; error?: string }> {
  const auth = await isAdminAuthenticated();
  if (!auth) return { success: false, error: "Unauthorized" };

  try {
    const updated = await dbService.orders.findByIdAndUpdate(id, update);
    revalidatePath("/admin/orders");
    revalidatePath("/admin");
    return { success: true, order: updated || undefined };
  } catch (err: any) {
    console.error("Update order status error:", err);
    return { success: false, error: "Failed to update status." };
  }
}

export async function deleteOrder(id: string): Promise<{ success: boolean; error?: string }> {
  const auth = await isAdminAuthenticated();
  if (!auth) return { success: false, error: "Unauthorized" };

  try {
    const res = await dbService.orders.findByIdAndDelete(id);
    revalidatePath("/admin/orders");
    revalidatePath("/admin");
    return { success: res };
  } catch (err: any) {
    console.error("Delete order error:", err);
    return { success: false, error: "Failed to delete order." };
  }
}

// --- Dashboard Statistics Actions ---

export async function getDashboardStats(): Promise<{
  totalProducts: number;
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
  totalRevenue: number;
  recentOrders: IOrder[];
} | null> {
  const auth = await isAdminAuthenticated();
  if (!auth) return null;

  try {
    const allProducts = await dbService.products.find();
    const allOrders = await dbService.orders.find();

    const totalProducts = allProducts.length;
    const totalOrders = allOrders.length;
    const pendingOrders = allOrders.filter(o => o.orderStatus === "Pending").length;
    const completedOrders = allOrders.filter(o => o.orderStatus === "Completed").length;

    // Calculate revenue from Completed orders
    const totalRevenue = allOrders
      .filter(o => o.orderStatus === "Completed")
      .reduce((sum, o) => sum + o.totalAmount, 0);

    // Get 5 most recent orders
    const recentOrders = allOrders.slice(0, 5);

    return {
      totalProducts,
      totalOrders,
      pendingOrders,
      completedOrders,
      totalRevenue,
      recentOrders,
    };
  } catch (err) {
    console.error("Get stats error:", err);
    return null;
  }
}
