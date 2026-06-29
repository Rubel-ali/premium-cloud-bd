"use client";

import React, { useState, useMemo } from "react";
import { IProduct } from "../lib/models";
import { useCart } from "../lib/CartContext";
import { Search, ShoppingCart, Check, Sparkles, Paintbrush, Play, Terminal, Layers } from "lucide-react";

interface ProductListProps {
  initialProducts: IProduct[];
}

const CATEGORIES = ["All", "AI Tools", "Design", "Streaming", "Dev Tools"];

export default function ProductList({ initialProducts }: ProductListProps) {
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [addedProductId, setAddedProductId] = useState<string | null>(null);

  // Filter products by category and search query
  const filteredProducts = useMemo(() => {
    return initialProducts.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch && product.status === "Active";
    });
  }, [initialProducts, selectedCategory, searchQuery]);

  const handleAddToCart = (product: IProduct) => {
    if (!product._id) return;
    addToCart(product);
    setAddedProductId(product._id);
    setTimeout(() => {
      setAddedProductId(null);
    }, 1500);
  };

  // Helper to render category icon
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "AI Tools":
        return <Sparkles className="h-4 w-4" />;
      case "Design":
        return <Paintbrush className="h-4 w-4" />;
      case "Streaming":
        return <Play className="h-4 w-4" />;
      case "Dev Tools":
        return <Terminal className="h-4 w-4" />;
      default:
        return <Layers className="h-4 w-4" />;
    }
  };

  return (
    <section id="products" className="py-24 relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-indigo-400 uppercase bg-indigo-500/10 px-3.5 py-1.5 rounded-full border border-indigo-500/20">
            Subscription Store
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Our Premium Products
          </h2>
          <p className="mt-4 text-base text-zinc-400">
            Browse through our catalog of verified premium accounts, AI tools, and design software subscriptions. Get instant delivery and genuine access.
          </p>
        </div>

        {/* Search & Filters Row */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-12">
          {/* Search Box */}
          <div className="relative w-full md:max-w-md">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500">
              <Search className="h-5 w-5" />
            </span>
            <input
              type="text"
              placeholder="Search premium tools..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/5 bg-zinc-900/50 text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 transition-all text-sm backdrop-blur-sm"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar max-w-full justify-start md:justify-end">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`flex items-center gap-2 whitespace-nowrap px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white border-transparent shadow-lg shadow-indigo-600/15 scale-105"
                    : "border-white/5 bg-zinc-900/40 text-zinc-400 hover:text-white hover:bg-zinc-900/80"
                }`}
              >
                {getCategoryIcon(category)}
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-white/10 rounded-2xl bg-zinc-900/10">
            <Layers className="mx-auto h-12 w-12 text-zinc-600" />
            <h3 className="mt-4 text-base font-semibold text-zinc-300">No products found</h3>
            <p className="mt-2 text-sm text-zinc-500 max-w-md mx-auto">
              We couldn't find any premium subscriptions matching your filters. Try checking your spelling or selecting another category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <div
                key={product._id}
                className="group flex flex-col justify-between rounded-2xl glass glass-hover overflow-hidden"
              >
                {/* Product Header / Visual */}
                <div className="p-5 flex-1">
                  {/* Category badge */}
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                    {product.category}
                  </span>

                  {/* Icon/Image Placeholder */}
                  <div className="mt-4 h-40 rounded-xl bg-gradient-to-br from-indigo-950/40 to-zinc-900 border border-white/5 flex items-center justify-center text-4xl font-bold text-zinc-300 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-300">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = "none";
                        }}
                      />
                    ) : (
                      <span>{product.name.charAt(0)}</span>
                    )}
                    {/* Glow overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60" />
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-zinc-100 group-hover:text-indigo-400 transition-colors duration-300">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400 line-clamp-3">
                    {product.description}
                  </p>
                </div>

                {/* Product Footer */}
                <div className="border-t border-white/5 p-5 bg-white/[0.01] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-zinc-500 block uppercase font-semibold">Price</span>
                    <span className="text-lg font-extrabold text-white">৳{product.price}</span>
                  </div>

                  <button
                    onClick={() => handleAddToCart(product)}
                    disabled={addedProductId === product._id}
                    className={`flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition-all duration-300 ${
                      addedProductId === product._id
                        ? "bg-emerald-600 text-white"
                        : "bg-white text-zinc-950 hover:bg-zinc-200 shadow-md shadow-white/5"
                    }`}
                  >
                    {addedProductId === product._id ? (
                      <>
                        <Check className="h-4 w-4" />
                        Added
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="h-4 w-4" />
                        Add to Cart
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
