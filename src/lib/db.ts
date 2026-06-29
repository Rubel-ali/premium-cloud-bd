import mongoose from "mongoose";
import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";
import { Product, Order, Admin, IProduct, IOrder, IAdmin } from "./models";

const MONGODB_URI = process.env.MONGODB_URI || "";
const JSON_DB_DIR = path.join(process.cwd(), "src/data");
const JSON_DB_PATH = path.join(JSON_DB_DIR, "db.json");

// Helper to stringify Mongo IDs safely
function serializeDoc<T>(doc: any): T {
  if (!doc) return doc;
  const serialized = JSON.parse(JSON.stringify(doc));
  if (doc._id) serialized._id = doc._id.toString();
  return serialized as T;
}

// Ensure JSON DB file exists
export function initJsonDb() {
  if (!fs.existsSync(JSON_DB_DIR)) {
    fs.mkdirSync(JSON_DB_DIR, { recursive: true });
  }
  if (!fs.existsSync(JSON_DB_PATH)) {
    fs.writeFileSync(
      JSON_DB_PATH,
      JSON.stringify({ products: [], orders: [], admins: [] }, null, 2),
      "utf8"
    );
  }
}

function readJsonDb(): { products: any[]; orders: any[]; admins: any[] } {
  initJsonDb();
  try {
    const data = fs.readFileSync(JSON_DB_PATH, "utf8");
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading JSON database, resetting...", err);
    return { products: [], orders: [], admins: [] };
  }
}

function writeJsonDb(data: { products: any[]; orders: any[]; admins: any[] }) {
  initJsonDb();
  fs.writeFileSync(JSON_DB_PATH, JSON.stringify(data, null, 2), "utf8");
}

export async function dbConnect() {
  let isMongo = false;
  if (MONGODB_URI) {
    if (mongoose.connection.readyState >= 1) {
      isMongo = true;
    } else {
      try {
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to MongoDB via Mongoose");
        isMongo = true;
      } catch (err) {
        console.error("MongoDB connection error, falling back to JSON DB", err);
        initJsonDb();
      }
    }
  } else {
    initJsonDb();
  }

  // Auto-seed default credentials & products if empty
  await seedDefaultData(isMongo);
  return isMongo;
}

async function seedDefaultData(isMongo: boolean) {
  let hasAdmins = false;
  let hasProducts = false;

  try {
    if (isMongo) {
      hasAdmins = (await Admin.countDocuments()) > 0;
      hasProducts = (await Product.countDocuments()) > 0;
    } else {
      const db = readJsonDb();
      hasAdmins = db.admins.length > 0;
      hasProducts = db.products.length > 0;
    }

    // Seed default Admin if none exists
    if (!hasAdmins) {
      const hashedPassword = await bcrypt.hash("admin123", 10);
      const defaultAdmin = {
        name: "Super Admin",
        email: "admin@premiumcloud.bd",
        password: hashedPassword,
      };

      if (isMongo) {
        await Admin.create(defaultAdmin);
      } else {
        const db = readJsonDb();
        db.admins.push({
          ...defaultAdmin,
          _id: "admin_seed_1",
        });
        writeJsonDb(db);
      }
      console.log("Seeded default admin: admin@premiumcloud.bd / admin123");
    }

    // Seed default Products if none exists
    if (!hasProducts) {
      const defaultProducts = [
        {
          name: "Claude Pro",
          slug: "claude-pro",
          description: "Get access to Claude 3.5 Sonnet, Claude 3 Opus, 5x more messages, and early access to new features.",
          price: 1200,
          image: "",
          category: "AI Tools",
          status: "Active" as const,
        },
        {
          name: "ChatGPT Plus",
          slug: "chatgpt-plus",
          description: "Access to GPT-4o, GPT-4, custom GPTs, image generation with DALL-E, and faster response times.",
          price: 1300,
          image: "",
          category: "AI Tools",
          status: "Active" as const,
        },
        {
          name: "Canva Pro",
          slug: "canva-pro",
          description: "Unlock premium templates, brand kits, background remover, premium fonts, and social scheduling.",
          price: 199,
          image: "",
          category: "Design",
          status: "Active" as const,
        },
        {
          name: "Cursor Pro",
          slug: "cursor-pro",
          description: "The AI-first code editor. Get unlimited completions, fast GPT-4/Claude 3.5 requests, and advanced codebase search.",
          price: 1500,
          image: "",
          category: "Dev Tools",
          status: "Active" as const,
        },
        {
          name: "Perplexity Pro",
          slug: "perplexity-pro",
          description: "Unlock Pro Search, co-pilot capability, upload files (PDFs, images), and choose your preferred AI model.",
          price: 1100,
          image: "",
          category: "AI Tools",
          status: "Active" as const,
        },
        {
          name: "Gemini Pro",
          slug: "gemini-pro",
          description: "Access Google's most capable AI model (Gemini 1.5 Pro) with 2M token context, high-speed coding assistance, and advanced reasoning.",
          price: 1000,
          image: "",
          category: "AI Tools",
          status: "Active" as const,
        },
      ];

      if (isMongo) {
        await Product.insertMany(defaultProducts);
      } else {
        const db = readJsonDb();
        db.products = defaultProducts.map((p, idx) => ({
          ...p,
          _id: `prod_seed_${idx + 1}`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }));
        writeJsonDb(db);
      }
      console.log("Seeded default subscription products");
    }
  } catch (err) {
    console.error("Seeding error:", err);
  }
}

// Unified Database Service to support both MongoDB & JSON DB
export const dbService = {
  products: {
    async find(filter: Partial<IProduct> = {}): Promise<IProduct[]> {
      const isMongo = await dbConnect();
      if (isMongo) {
        const query: any = {};
        if (filter.status) query.status = filter.status;
        if (filter.category) query.category = filter.category;
        if (filter.slug) query.slug = filter.slug;
        const list = await Product.find(query).sort({ createdAt: -1 }).lean();
        return list.map(doc => serializeDoc<IProduct>(doc));
      } else {
        const db = readJsonDb();
        let list = [...db.products];
        if (filter.status) list = list.filter(p => p.status === filter.status);
        if (filter.category) list = list.filter(p => p.category === filter.category);
        if (filter.slug) list = list.filter(p => p.slug === filter.slug);
        return list.reverse(); // Newest first fallback
      }
    },

    async findById(id: string): Promise<IProduct | null> {
      const isMongo = await dbConnect();
      if (isMongo) {
        const doc = await Product.findById(id).lean();
        return doc ? serializeDoc<IProduct>(doc) : null;
      } else {
        const db = readJsonDb();
        const doc = db.products.find(p => p._id === id);
        return doc || null;
      }
    },

    async create(data: Omit<IProduct, "_id">): Promise<IProduct> {
      const isMongo = await dbConnect();
      if (isMongo) {
        const doc = await Product.create(data);
        return serializeDoc<IProduct>(doc.toObject());
      } else {
        const db = readJsonDb();
        const newProduct = {
          ...data,
          _id: "prod_" + Math.random().toString(36).substring(2, 11),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        db.products.push(newProduct);
        writeJsonDb(db);
        return newProduct;
      }
    },

    async findByIdAndUpdate(id: string, updateData: Partial<IProduct>): Promise<IProduct | null> {
      const isMongo = await dbConnect();
      if (isMongo) {
        const doc = await Product.findByIdAndUpdate(id, updateData, { new: true }).lean();
        return doc ? serializeDoc<IProduct>(doc) : null;
      } else {
        const db = readJsonDb();
        const idx = db.products.findIndex(p => p._id === id);
        if (idx === -1) return null;
        const updated = {
          ...db.products[idx],
          ...updateData,
          updatedAt: new Date().toISOString(),
        };
        db.products[idx] = updated;
        writeJsonDb(db);
        return updated;
      }
    },

    async findByIdAndDelete(id: string): Promise<boolean> {
      const isMongo = await dbConnect();
      if (isMongo) {
        const res = await Product.findByIdAndDelete(id);
        return !!res;
      } else {
        const db = readJsonDb();
        const initialLen = db.products.length;
        db.products = db.products.filter(p => p._id !== id);
        writeJsonDb(db);
        return db.products.length < initialLen;
      }
    },
  },

  orders: {
    async find(filter: Partial<IOrder> = {}): Promise<IOrder[]> {
      const isMongo = await dbConnect();
      if (isMongo) {
        const query: any = {};
        if (filter.orderStatus) query.orderStatus = filter.orderStatus;
        if (filter.paymentStatus) query.paymentStatus = filter.paymentStatus;
        if (filter.orderId) query.orderId = filter.orderId;
        const list = await Order.find(query).sort({ createdAt: -1 }).lean();
        return list.map(doc => serializeDoc<IOrder>(doc));
      } else {
        const db = readJsonDb();
        let list = [...db.orders];
        if (filter.orderStatus) list = list.filter(o => o.orderStatus === filter.orderStatus);
        if (filter.paymentStatus) list = list.filter(o => o.paymentStatus === filter.paymentStatus);
        if (filter.orderId) list = list.filter(o => o.orderId === filter.orderId);
        return list.reverse();
      }
    },

    async findById(id: string): Promise<IOrder | null> {
      const isMongo = await dbConnect();
      if (isMongo) {
        const doc = await Order.findById(id).lean();
        return doc ? serializeDoc<IOrder>(doc) : null;
      } else {
        const db = readJsonDb();
        const doc = db.orders.find(o => o._id === id || o.orderId === id);
        return doc || null;
      }
    },

    async create(data: Omit<IOrder, "_id" | "orderId" | "paymentStatus" | "orderStatus" | "createdAt"> & { orderId: string; paymentStatus: IOrder["paymentStatus"]; orderStatus: IOrder["orderStatus"] }): Promise<IOrder> {
      const isMongo = await dbConnect();
      if (isMongo) {
        const doc = await Order.create(data);
        return serializeDoc<IOrder>(doc.toObject());
      } else {
        const db = readJsonDb();
        const newOrder = {
          ...data,
          _id: "ord_" + Math.random().toString(36).substring(2, 11),
          createdAt: new Date().toISOString(),
        };
        db.orders.push(newOrder);
        writeJsonDb(db);
        return newOrder;
      }
    },

    async findByIdAndUpdate(id: string, updateData: Partial<IOrder>): Promise<IOrder | null> {
      const isMongo = await dbConnect();
      if (isMongo) {
        const doc = await Order.findByIdAndUpdate(id, updateData, { new: true }).lean();
        return doc ? serializeDoc<IOrder>(doc) : null;
      } else {
        const db = readJsonDb();
        const idx = db.orders.findIndex(o => o._id === id || o.orderId === id);
        if (idx === -1) return null;
        const updated = {
          ...db.orders[idx],
          ...updateData,
        };
        db.orders[idx] = updated;
        writeJsonDb(db);
        return updated;
      }
    },

    async findByIdAndDelete(id: string): Promise<boolean> {
      const isMongo = await dbConnect();
      if (isMongo) {
        const res = await Order.findByIdAndDelete(id);
        return !!res;
      } else {
        const db = readJsonDb();
        const initialLen = db.orders.length;
        db.orders = db.orders.filter(o => o._id !== id && o.orderId !== id);
        writeJsonDb(db);
        return db.orders.length < initialLen;
      }
    },
  },

  admins: {
    async findOne(filter: Partial<IAdmin>): Promise<IAdmin | null> {
      const isMongo = await dbConnect();
      if (isMongo) {
        const doc = await Admin.findOne(filter).lean();
        return doc ? serializeDoc<IAdmin>(doc) : null;
      } else {
        const db = readJsonDb();
        const doc = db.admins.find(a => {
          if (filter.email && a.email !== filter.email) return false;
          if (filter._id && a._id !== filter._id) return false;
          return true;
        });
        return doc || null;
      }
    },

    async create(data: IAdmin): Promise<IAdmin> {
      const isMongo = await dbConnect();
      if (isMongo) {
        const doc = await Admin.create(data);
        return serializeDoc<IAdmin>(doc.toObject());
      } else {
        const db = readJsonDb();
        const newAdmin = {
          ...data,
          _id: "admin_" + Math.random().toString(36).substring(2, 11),
        };
        db.admins.push(newAdmin);
        writeJsonDb(db);
        return newAdmin;
      }
    },
  },
};
