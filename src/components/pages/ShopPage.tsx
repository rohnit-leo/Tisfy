import React, { useState } from "react";
import { Product, ProductCategory } from "../../types";
import { ProductCard } from "../ProductCard";
import { Search } from "lucide-react";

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
  onToggleCompare?: (product: Product) => void;
  comparedIds?: string[];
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
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");

  const categories: { id: ProductCategory | "all"; name: string }[] = [
    { id: "all", name: "All Categories" },
    { id: "haircare", name: "Haircare" },
    { id: "beauty-electronics", name: "Appliances" },
    { id: "skincare", name: "Skincare" },
    { id: "makeup", name: "Makeup" },
    { id: "press-on-nails", name: "Nails" },
    { id: "salon-essentials", name: "Essentials" },
  ];

  const brandsList = ["all", "Olaplex", "Dyson", "L'Oréal Professionnel", "Wella", "Moroccanoil", "Cetaphil", "O3+", "MAC", "Ikonic", "Wahl", "Plum"];

  // Filter Pipeline
  const filtered = products.filter((p) => {
    if (selectedCategory !== "all" && p.category !== selectedCategory) return false;
    if (selectedBrand !== "all" && p.brand !== selectedBrand) return false;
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
    <div className="py-8 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-100 pb-4">
          <h1 className="text-2xl font-bold text-gray-900 uppercase tracking-wide">
            {selectedCategory === "all" ? "All Products" : categories.find(c => c.id === selectedCategory)?.name}
          </h1>
          
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500 font-medium whitespace-nowrap">
              {sorted.length} Products
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded text-xs font-semibold text-gray-700 focus:outline-none focus:ring-1 focus:ring-gray-400"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Left Sidebar Filters */}
          <div className="w-full lg:w-56 flex-shrink-0 space-y-8">
            {/* Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded text-xs focus:outline-none focus:ring-1 focus:ring-gray-400"
              />
            </div>

            {/* Categories */}
            <div>
              <h3 className="font-bold text-xs text-gray-900 uppercase tracking-wider mb-3">
                Categories
              </h3>
              <ul className="space-y-1.5 text-xs">
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <button
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`w-full text-left py-1 hover:text-blue-600 transition-colors ${
                        selectedCategory === cat.id ? "font-bold text-gray-900" : "text-gray-600"
                      }`}
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Brands */}
            <div>
              <h3 className="font-bold text-xs text-gray-900 uppercase tracking-wider mb-3">
                Brands
              </h3>
              <ul className="space-y-1.5 text-xs max-h-64 overflow-y-auto pr-2 scrollbar-thin">
                {brandsList.map((b) => (
                  <li key={b}>
                    <button
                      onClick={() => setSelectedBrand(b)}
                      className={`w-full text-left py-1 hover:text-blue-600 transition-colors ${
                        selectedBrand === b ? "font-bold text-gray-900" : "text-gray-600"
                      }`}
                    >
                      {b === "all" ? "All Brands" : b}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Product Grid */}
          <div className="flex-1 w-full">
            {sorted.length === 0 ? (
              <div className="text-center py-20 bg-gray-50 rounded-lg border border-gray-100">
                <p className="font-bold text-gray-900 text-lg mb-2">No Products Found</p>
                <p className="text-sm text-gray-500 mb-6">Try adjusting your filters or search terms.</p>
                <button
                  onClick={() => {
                    setSelectedCategory("all");
                    setSelectedBrand("all");
                    setSearchQuery("");
                  }}
                  className="px-6 py-2 bg-gray-900 text-white font-bold text-xs uppercase tracking-wider rounded hover:bg-black transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
                {sorted.map((product) => (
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
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
};
