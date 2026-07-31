import React, { useState } from "react";
import { Product, ProductCategory } from "../../types";
import { ProductCard } from "../ProductCard";
import { Search, Filter, SlidersHorizontal, Grid, List } from "lucide-react";

interface ShopPageProps {
  products: Product[];
  selectedCategory: ProductCategory | "all";
  setSelectedCategory: (cat: ProductCategory | "all") => void;
  selectedBrand: string | "all";
  setSelectedBrand: (brand: string | "all") => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: string[];
  onToggleCompare: (product: Product) => void;
  comparedIds: string[];
}

export const ShopPage: React.FC<ShopPageProps> = ({
  products,
  selectedCategory,
  setSelectedCategory,
  selectedBrand,
  setSelectedBrand,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  onToggleCompare,
  comparedIds,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");
  const [salonOnly, setSalonOnly] = useState(false);

  const categories: { id: ProductCategory | "all"; name: string }[] = [
    { id: "all", name: "All Categories" },
    { id: "haircare", name: "Professional Haircare" },
    { id: "beauty-electronics", name: "Beauty Electronics" },
    { id: "skincare", name: "Dermaceutical Skincare" },
    { id: "makeup", name: "Luxury Makeup" },
    { id: "press-on-nails", name: "Press-On Nails" },
    { id: "salon-essentials", name: "Salon Essentials" },
  ];

  const brandsList = ["all", "Olaplex", "Dyson", "L'Oréal Professionnel", "Wella", "Moroccanoil", "Cetaphil", "O3+", "MAC", "Ikonic", "Wahl", "Plum"];

  // Filter Pipeline
  const filtered = products.filter((p) => {
    if (selectedCategory !== "all" && p.category !== selectedCategory) return false;
    if (selectedBrand !== "all" && p.brand !== selectedBrand) return false;
    if (salonOnly && !p.isSalonExclusive) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.keyIngredients.some((i) => i.toLowerCase().includes(q))
      );
    }
    return true;
  });

  // Sort Pipeline
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="py-10 bg-white font-sans min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Title */}
        <div className="pb-8 mb-8 border-b border-stone-200">
          <span className="text-xs uppercase font-bold tracking-widest text-amber-800 block">
            Verified Professional Marketplace
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-stone-900 mt-1">
            Browse Authentic Salon Products
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-2 max-w-2xl">
            Filter through 100% verified haircare, skincare, styling appliances & backbar essentials.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Sidebar Filters */}
          <div className="lg:col-span-3 space-y-6 bg-stone-50 p-6 rounded-3xl border border-stone-200/90">
            <div>
              <h3 className="font-serif font-bold text-sm text-stone-900 uppercase tracking-wider mb-3">
                Categories
              </h3>
              <div className="space-y-1.5 text-xs">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl transition-all font-medium ${
                      selectedCategory === cat.id
                        ? "bg-stone-900 text-white font-bold shadow-xs"
                        : "text-stone-700 hover:bg-stone-200/80"
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-stone-200 pt-6">
              <h3 className="font-serif font-bold text-sm text-stone-900 uppercase tracking-wider mb-3">
                Brand
              </h3>
              <div className="space-y-1 text-xs max-h-48 overflow-y-auto pr-1">
                {brandsList.map((b) => (
                  <button
                    key={b}
                    onClick={() => setSelectedBrand(b)}
                    className={`w-full text-left px-3 py-1.5 rounded-lg transition-all font-medium capitalize ${
                      selectedBrand === b
                        ? "bg-amber-100 text-amber-950 font-bold"
                        : "text-stone-600 hover:text-stone-900"
                    }`}
                  >
                    {b === "all" ? "All Brands" : b}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-stone-200 pt-6">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-stone-800">
                <input
                  type="checkbox"
                  checked={salonOnly}
                  onChange={(e) => setSalonOnly(e.target.checked)}
                  className="rounded text-amber-600 focus:ring-amber-500 w-4 h-4"
                />
                <span>Salon Exclusive Items Only</span>
              </label>
            </div>
          </div>

          {/* Right Column: Search Bar & Product Grid */}
          <div className="lg:col-span-9 space-y-6">
            {/* Top Bar Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-stone-50 rounded-2xl border border-stone-200">
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-white border border-stone-300 rounded-xl text-xs focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                <span className="text-xs text-stone-500 font-medium">
                  Showing {sorted.length} items
                </span>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-3 py-2 bg-white border border-stone-300 rounded-xl text-xs font-semibold text-stone-800 focus:outline-none"
                >
                  <option value="featured">Featured Order</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            {/* Product Cards Grid */}
            {sorted.length === 0 ? (
              <div className="text-center py-16 bg-stone-50 rounded-3xl border border-stone-200 space-y-3">
                <p className="font-serif font-bold text-stone-800 text-lg">No Matching Products</p>
                <p className="text-xs text-stone-500 max-w-sm mx-auto">
                  Try clearing your active filters or searching for different keywords like "Olaplex" or "Shampoo".
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory("all");
                    setSelectedBrand("all");
                    setSearchQuery("");
                    setSalonOnly(false);
                  }}
                  className="px-4 py-2 bg-[#C5A059] text-[#141414] font-bold text-xs rounded-xl hover:bg-[#B38F48]"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
                {sorted.map((product) => (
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
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
