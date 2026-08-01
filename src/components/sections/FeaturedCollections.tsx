import React, { useState } from "react";
import { Product } from "../../types";
import { ProductCard } from "../ProductCard";
import { ArrowRight } from "lucide-react";

interface FeaturedCollectionsProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: string[];
  onToggleCompare?: (product: Product) => void;
  comparedIds?: string[];
  onViewAll: () => void;
}

export const FeaturedCollections: React.FC<FeaturedCollectionsProps> = ({
  products,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  onViewAll,
}) => {
  const [activeTab, setActiveTab] = useState<"bestsellers" | "salon" | "trending" | "all">("bestsellers");

  const filteredProducts = products.filter((p) => {
    if (activeTab === "bestsellers") return p.isBestseller;
    if (activeTab === "salon") return p.isSalonExclusive;
    if (activeTab === "trending") return p.isTrending;
    return true;
  });

  return (
    <section className="py-8 sm:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 pb-4 border-b border-gray-200">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#141414] uppercase tracking-wide">
              Trending Products
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mt-4 md:mt-0">
            {["bestsellers", "salon", "trending", "all"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold uppercase tracking-wider transition-all ${
                  activeTab === tab
                    ? "bg-gray-900 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {tab === "bestsellers" ? "Bestsellers" : tab === "salon" ? "Exclusives" : tab === "trending" ? "Trending" : "All"}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid - 2 Column on Mobile */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {filteredProducts.slice(0, 8).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={wishlistIds.includes(product.id)}
            />
          ))}
        </div>

        {/* Bottom CTA to view complete marketplace */}
        <div className="mt-10 text-center">
          <button
            onClick={onViewAll}
            className="inline-flex items-center gap-2 px-8 py-3 bg-white border border-gray-300 hover:border-gray-900 text-gray-900 font-bold text-xs uppercase tracking-wider rounded transition-all"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
