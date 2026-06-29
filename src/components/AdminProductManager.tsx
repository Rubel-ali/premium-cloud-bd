"use client";

import React, { useState } from "react";
import { IProduct } from "../lib/models";
import { addProduct, updateProduct, deleteProduct } from "../lib/actions";
import { Plus, Edit, Trash2, X, AlertCircle, Sparkles, Layers, Image as ImageIcon } from "lucide-react";

interface AdminProductManagerProps {
  initialProducts: IProduct[];
}

export default function AdminProductManager({ initialProducts }: AdminProductManagerProps) {
  const [products, setProducts] = useState<IProduct[]>(initialProducts);

  // Modals state
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<IProduct | null>(null);

  // Form states
  const [name, setName] = useState("");
  const [category, setCategory] = useState("AI Tools");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [status, setStatus] = useState<"Active" | "Inactive">("Active");

  // Error/loading states
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const resetForm = () => {
    setName("");
    setCategory("AI Tools");
    setPrice("");
    setDescription("");
    setImage("");
    setStatus("Active");
    setError("");
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const priceNum = parseFloat(price);
    if (!name.trim() || isNaN(priceNum) || !description.trim()) {
      setError("Please fill in name, price, and description fields.");
      setLoading(false);
      return;
    }

    try {
      const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      const res = await addProduct({
        name,
        slug,
        description,
        price: priceNum,
        image: image.trim(),
        category,
        status
      });

      if (res.success && res.product) {
        setProducts([res.product, ...products]);
        setIsAddOpen(false);
        resetForm();
      } else {
        setError(res.error || "Failed to create product.");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleEditOpen = (product: IProduct) => {
    setSelectedProduct(product);
    setName(product.name);
    setCategory(product.category);
    setPrice(product.price.toString());
    setDescription(product.description);
    setImage(product.image || "");
    setStatus(product.status);
    setIsEditOpen(true);
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!selectedProduct?._id) return;

    const priceNum = parseFloat(price);
    if (!name.trim() || isNaN(priceNum) || !description.trim()) {
      setError("Please fill in all required fields.");
      setLoading(false);
      return;
    }

    try {
      const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      const res = await updateProduct(selectedProduct._id, {
        name,
        slug,
        description,
        price: priceNum,
        image: image.trim(),
        category,
        status
      });

      if (res.success && res.product) {
        setProducts(
          products.map((p) => (p._id === selectedProduct._id ? res.product! : p))
        );
        setIsEditOpen(false);
        setSelectedProduct(null);
        resetForm();
      } else {
        setError(res.error || "Failed to update product.");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      const res = await deleteProduct(id);
      if (res.success) {
        setProducts(products.filter((p) => p._id !== id));
      } else {
        alert(res.error || "Failed to delete product.");
      }
    } catch (err) {
      alert("An error occurred. Please try again.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">Product Management</h1>
          <p className="text-xs text-zinc-400 mt-1">Create, update, and manage your subscription catalog listings.</p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setIsAddOpen(true);
          }}
          className="flex h-10 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 text-xs font-bold text-white shadow-lg hover:from-violet-700 hover:to-indigo-700 transition-all duration-300"
        >
          <Plus className="h-4 w-4" />
          Add Product
        </button>
      </div>

      {/* Products Table Card */}
      <div className="p-6 rounded-2xl glass">
        {products.length === 0 ? (
          <div className="text-center py-12 text-zinc-500 text-xs">
            No products listed yet. Click "Add Product" to populate the store.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-white/5 text-zinc-500 uppercase font-bold tracking-wider">
                  <th className="pb-3 pr-4">Product Name</th>
                  <th className="pb-3 px-4">Category</th>
                  <th className="pb-3 px-4">Price</th>
                  <th className="pb-3 px-4">Status</th>
                  <th className="pb-3 pl-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-zinc-300 font-medium">
                {products.map((product) => (
                  <tr key={product._id} className="hover:bg-white/[0.01] transition-colors">
                    {/* Name */}
                    <td className="py-3.5 pr-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center text-xs font-bold text-zinc-400 shrink-0">
                          {product.name.charAt(0)}
                        </div>
                        <div>
                          <span className="font-bold text-zinc-100 block">{product.name}</span>
                          <span className="text-[10px] text-zinc-500 block truncate max-w-[240px]">
                            {product.description}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3.5 px-4 font-semibold">{product.category}</td>

                    {/* Price */}
                    <td className="py-3.5 px-4 text-white font-bold">৳{product.price}</td>

                    {/* Status badge */}
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                          product.status === "Active"
                            ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
                            : "text-zinc-400 bg-zinc-500/10 border-zinc-500/20"
                        }`}
                      >
                        {product.status}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 pl-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEditOpen(product)}
                          className="h-8 w-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                          title="Edit"
                        >
                          <Edit className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(product._id!)}
                          className="h-8 w-8 rounded-lg bg-red-500/5 border border-red-500/10 flex items-center justify-center text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* --- ADD PRODUCT MODAL --- */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsAddOpen(false)} />
          <div className="relative w-full max-w-lg rounded-2xl border border-white/10 bg-zinc-900 p-6 shadow-2xl animate-fadeIn text-left text-white max-h-[90vh] overflow-y-auto no-scrollbar">
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
              <h3 className="text-base font-bold flex items-center gap-2">
                <Layers className="h-5 w-5 text-indigo-400" />
                Add New Product
              </h3>
              <button
                onClick={() => setIsAddOpen(false)}
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/5 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 flex items-center gap-2 text-xs">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <p>{error}</p>
              </div>
            )}

            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5 col-span-2 sm:col-span-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                    Product Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Claude Pro"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-white/5 bg-zinc-950 text-white text-xs placeholder-zinc-600 focus:outline-none focus:border-indigo-500/50"
                  />
                </div>

                <div className="space-y-1.5 col-span-2 sm:col-span-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                    Price (BDT) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 1200"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-white/5 bg-zinc-950 text-white text-xs placeholder-zinc-600 focus:outline-none focus:border-indigo-500/50"
                  />
                </div>

                <div className="space-y-1.5 col-span-2 sm:col-span-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-white/5 bg-zinc-950 text-white text-xs focus:outline-none focus:border-indigo-500/50"
                  >
                    <option value="AI Tools">AI Tools</option>
                    <option value="Design">Design</option>
                    <option value="Streaming">Streaming</option>
                    <option value="Dev Tools">Dev Tools</option>
                  </select>
                </div>

                <div className="space-y-1.5 col-span-2 sm:col-span-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as "Active" | "Inactive")}
                    className="w-full px-3 py-2 rounded-xl border border-white/5 bg-zinc-950 text-white text-xs focus:outline-none focus:border-indigo-500/50"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                  Image Path / URL
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
                    <ImageIcon className="h-4 w-4" />
                  </span>
                  <input
                    type="text"
                    placeholder="e.g. /images/claude.png (leave blank for letter logo)"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-white/5 bg-zinc-950 text-white text-xs placeholder-zinc-600 focus:outline-none focus:border-indigo-500/50"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                  Short Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Give a short account detail, subscription validation instructions, shared/private info..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-white/5 bg-zinc-950 text-white text-xs placeholder-zinc-600 focus:outline-none focus:border-indigo-500/50 resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-white/5 pt-4">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="h-10 px-5 rounded-xl border border-white/10 text-zinc-400 text-xs font-semibold hover:bg-white/5 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="h-10 px-5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-bold hover:from-violet-700 hover:to-indigo-700 disabled:opacity-50"
                >
                  {loading ? "Adding..." : "Add Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- EDIT PRODUCT MODAL --- */}
      {isEditOpen && selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsEditOpen(false)} />
          <div className="relative w-full max-w-lg rounded-2xl border border-white/10 bg-zinc-900 p-6 shadow-2xl animate-fadeIn text-left text-white max-h-[90vh] overflow-y-auto no-scrollbar">
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
              <h3 className="text-base font-bold flex items-center gap-2">
                <Edit className="h-5 w-5 text-indigo-400" />
                Edit Product: {selectedProduct.name}
              </h3>
              <button
                onClick={() => setIsEditOpen(false)}
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/5 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 flex items-center gap-2 text-xs">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <p>{error}</p>
              </div>
            )}

            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5 col-span-2 sm:col-span-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                    Product Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Claude Pro"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-white/5 bg-zinc-950 text-white text-xs placeholder-zinc-600 focus:outline-none focus:border-indigo-500/50"
                  />
                </div>

                <div className="space-y-1.5 col-span-2 sm:col-span-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                    Price (BDT) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 1200"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-white/5 bg-zinc-950 text-white text-xs placeholder-zinc-600 focus:outline-none focus:border-indigo-500/50"
                  />
                </div>

                <div className="space-y-1.5 col-span-2 sm:col-span-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-white/5 bg-zinc-950 text-white text-xs focus:outline-none focus:border-indigo-500/50"
                  >
                    <option value="AI Tools">AI Tools</option>
                    <option value="Design">Design</option>
                    <option value="Streaming">Streaming</option>
                    <option value="Dev Tools">Dev Tools</option>
                  </select>
                </div>

                <div className="space-y-1.5 col-span-2 sm:col-span-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as "Active" | "Inactive")}
                    className="w-full px-3 py-2 rounded-xl border border-white/5 bg-zinc-950 text-white text-xs focus:outline-none focus:border-indigo-500/50"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                  Image Path / URL
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
                    <ImageIcon className="h-4 w-4" />
                  </span>
                  <input
                    type="text"
                    placeholder="e.g. /images/claude.png"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-white/5 bg-zinc-950 text-white text-xs placeholder-zinc-600 focus:outline-none focus:border-indigo-500/50"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                  Short Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Subscription description details..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-white/5 bg-zinc-950 text-white text-xs placeholder-zinc-600 focus:outline-none focus:border-indigo-500/50 resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-white/5 pt-4">
                <button
                  type="button"
                  onClick={() => setIsEditOpen(false)}
                  className="h-10 px-5 rounded-xl border border-white/10 text-zinc-400 text-xs font-semibold hover:bg-white/5 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="h-10 px-5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-bold hover:from-violet-700 hover:to-indigo-700 disabled:opacity-50"
                >
                  {loading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
