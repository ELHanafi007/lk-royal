"use client";

import { products } from "@/data/products";
import ProductCard from "./ProductCard";
import { useState } from "react";

export default function ProductGrid() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "For Her", "For Him", "Unisex", "Signature", "Pure Oils"];

  const filteredProducts = filter === "All" 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <section className="py-32 max-w-7xl mx-auto px-6 sm:px-12">
      <div className="text-center mb-24">
        <h2 className="text-4xl md:text-5xl font-serif mb-6 text-[#1A1A1A]">Seasonal Favorites</h2>
        <div className="w-12 h-[1px] bg-[#D4AF37] mx-auto mb-8" />
        <div className="flex flex-wrap justify-center gap-6 text-[10px] uppercase tracking-[0.3em] font-bold text-[#4A4A4A]">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setFilter(cat)}
              className={`${filter === cat ? "text-[#D4AF37]" : "hover:text-[#1A1A1A]"} transition-colors`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
