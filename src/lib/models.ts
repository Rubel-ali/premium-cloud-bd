import mongoose, { Schema, Document, Model } from "mongoose";

// --- TypeScript Interfaces ---

export interface IProduct {
  _id?: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  image: string;
  category: string;
  status: "Active" | "Inactive";
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface IOrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface IOrder {
  _id?: string;
  orderId: string; // Unique user-facing order identifier, e.g. PCB-123456
  customerName: string;
  phone: string;
  email?: string;
  facebookLink?: string;
  products: IOrderItem[];
  totalAmount: number;
  paymentMethod: "bKash" | "Nagad" | "Rocket";
  senderNumber: string;
  transactionId: string;
  paymentStatus: "Pending Verification" | "Paid" | "Completed" | "Cancelled";
  orderStatus: "Pending" | "Completed" | "Cancelled";
  createdAt?: string | Date;
}

export interface IAdmin {
  _id?: string;
  name: string;
  email: string;
  password?: string;
}

// --- Mongoose Document Types ---

export interface IProductDoc extends Document, Omit<IProduct, "_id"> { }
export interface IOrderDoc extends Document, Omit<IOrder, "_id"> { }
export interface IAdminDoc extends Document, Omit<IAdmin, "_id"> { }

// --- Mongoose Schemas ---

const ProductSchema = new Schema<IProductDoc>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, required: true },
    category: { type: String, required: true },
    status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
  },
  { timestamps: true }
);

const OrderItemSchema = new Schema<IOrderItem>({
  productId: { type: String, required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  image: { type: String },
});

const OrderSchema = new Schema<IOrderDoc>(
  {
    orderId: { type: String, required: true, unique: true },
    customerName: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
    facebookLink: { type: String },
    products: [OrderItemSchema],
    totalAmount: { type: Number, required: true },
    paymentMethod: { type: String, enum: ["bKash", "Nagad", "Rocket"], required: true },
    senderNumber: { type: String, required: true },
    transactionId: { type: String, required: true },
    paymentStatus: {
      type: String,
      enum: ["Pending Verification", "Paid", "Completed", "Cancelled"],
      default: "Pending Verification",
    },
    orderStatus: { type: String, enum: ["Pending", "Completed", "Cancelled"], default: "Pending" },
  },
  { timestamps: true }
);

const AdminSchema = new Schema<IAdminDoc>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

// Avoid OverwriteModelError in Next.js HMR environment
export const Product: Model<IProductDoc> =
  mongoose.models.Product || mongoose.model<IProductDoc>("Product", ProductSchema);

export const Order: Model<IOrderDoc> =
  mongoose.models.Order || mongoose.model<IOrderDoc>("Order", OrderSchema);

export const Admin: Model<IAdminDoc> =
  mongoose.models.Admin || mongoose.model<IAdminDoc>("Admin", AdminSchema);
