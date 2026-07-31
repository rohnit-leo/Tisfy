import React, { useState } from "react";
import { Product } from "../../types";
import { ProductCard } from "../ProductCard";
import { ArrowRight, Sparkles } from "lucide-react";

interface FeaturedCollectionsProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: string[];
  onToggleCompare: (product: Product) => void;
  comparedIds: string[];
  onViewAll: () => void;
}

export const FeaturedCollections: React.FC<FeaturedCollectionsProps> = ({
  products,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  onToggleCompare,
  comparedIds,
  onViewAll,
}) => {
  const [activeTab, setActiveTab] = useState<"bestsellers" | "salon" | "trending" | "all">(
    "bestsellers"
  );

  const filteredProducts = products.filter((p) => {
    if (activeTab === "bestsellers") return p.isBestseller;
    if (activeTab === "salon") return p.isSalonExclusive;
    if (activeTab === "trending") return p.isTrending;
    return true;
  });

  return (
    <section className="py-16 bg-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-stone-200">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-amber-800 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Certified Salon Quality
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-stone-900 mt-1">
              Featured Luxury Collections
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mt-4 md:mt-0">
            <button
              onClick={() => setActiveTab("bestsellers")}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                activeTab === "bestsellers"
                  ? "bg-[#C5A059] text-white shadow-sm font-bold"
                  : "bg-[#F5F2ED] text-[#141414]/70 hover:text-[#141414]"
              }`}
            >
              Top Bestsellers
            </button>

            <button
              onClick={() => setActiveTab("salon")}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                activeTab === "salon"
                  ? "bg-[#C5A059] text-white shadow-sm font-bold"
                  : "bg-[#F5F2ED] text-[#141414]/70 hover:text-[#141414]"
              }`}
            >
              Salon Pro Exclusives
            </button>

            <button
              onClick={() => setActiveTab("trending")}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                activeTab === "trending"
                  ? "bg-[#C5A059] text-white shadow-sm font-bold"
                  : "bg-[#F5F2ED] text-[#141414]/70 hover:text-[#141414]"
              }`}
            >
              Trending Now
            </button>

            <button
              onClick={() => setActiveTab("all")}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                activeTab === "all"
                  ? "bg-[#C5A059] text-white shadow-sm font-bold"
                  : "bg-[#F5F2ED] text-[#141414]/70 hover:text-[#141414]"
              }`}
            >
              All Products
            </button>
          </div>
        </div>

        {/* Product Cards Grid - 2 Column on Mobile */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {filteredProducts.slice(0, 8).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleCompare={onToggleCompare}
              isCompared={comparedIds.includes(product.id)}
            />
          ))}
        </div>

        {/* Bottom CTA to view complete marketplace */}
        <div className="mt-12 text-center">
          <button
            onClick={onViewAll}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-stone-100 hover:bg-stone-900 hover:text-white text-stone-900 font-bold text-xs uppercase tracking-wider rounded-2xl transition-all shadow-xs"
          >
            <span>Explore Entire TISFY SHOP Marketplace</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
