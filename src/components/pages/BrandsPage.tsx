import React, { useState } from "react";
import { Brand, Product } from "../../types";
import { ProductCard } from "../ProductCard";
import { Search, ShieldCheck, Sparkles, ChevronRight, ArrowLeft } from "lucide-react";

interface BrandsPageProps {
  brands: Brand[];
  products: Product[];
  selectedBrandId?: string;
  onSelectBrand: (brandId: string) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: string[];
  setActiveView: (view: any) => void;
}

export const BrandsPage: React.FC<BrandsPageProps> = ({
  brands,
  products,
  selectedBrandId = "all",
  onSelectBrand,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  setActiveView
}) => {
  const [searchQuery, setSearchQuery] = useState("");

  const activeBrand = brands.find(
    (b) => b.id.toLowerCase() === selectedBrandId.toLowerCase() || b.name.toLowerCase() === selectedBrandId.toLowerCase()
  );

  const filteredBrands = brands.filter((b) =>
    b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const brandProducts = selectedBrandId === "all" || !activeBrand
    ? products
    : products.filter((p) => p.brand.toLowerCase() === activeBrand.name.toLowerCase() || p.brand.toLowerCase() === activeBrand.id.toLowerCase());

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Breadcrumb & Title */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs font-medium text-gray-500 mb-2">
            <button onClick={() => setActiveView("home")} className="hover:text-rose-600 transition-colors">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gray-900 font-semibold">Official Brands</span>
            {activeBrand && (
              <>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-rose-600 font-bold">{activeBrand.name}</span>
              </>
            )}
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                {activeBrand ? activeBrand.name : "Shop By Brand"}
              </h1>
              <p className="text-sm sm:text-base text-gray-600 mt-1">
                {activeBrand
                  ? activeBrand.description
                  : "Discover 100% genuine, authorized professional beauty and salon brands."}
              </p>
            </div>

            {selectedBrandId !== "all" && (
              <button
                onClick={() => onSelectBrand("all")}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 text-sm font-semibold transition-colors shadow-sm self-start"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>View All Brands</span>
              </button>
            )}
          </div>
        </div>

        {/* Brands Selector Carousel / Grid */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 mb-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-rose-600" />
              <h2 className="text-lg font-bold text-gray-900">Official Brand Directory</h2>
            </div>

            {/* Brand Search */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search brands..."
                className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-500 transition-all"
              />
            </div>
          </div>

          {/* Brands Pills / Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            <button
              onClick={() => onSelectBrand("all")}
              className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between h-24 ${
                selectedBrandId === "all"
                  ? "border-rose-600 bg-rose-50 ring-2 ring-rose-500/20 text-rose-900"
                  : "border-gray-200 bg-gray-50/50 hover:bg-gray-100 text-gray-800"
              }`}
            >
              <div className="text-xs font-bold uppercase tracking-wider text-rose-600">All Brands</div>
              <div className="text-sm font-extrabold">All Catalog</div>
              <div className="text-[10px] text-gray-500">{products.length} Products</div>
            </button>

            {filteredBrands.map((brand) => {
              const isSelected = selectedBrandId.toLowerCase() === brand.id.toLowerCase() || selectedBrandId.toLowerCase() === brand.name.toLowerCase();
              const pCount = products.filter((p) => p.brand.toLowerCase() === brand.name.toLowerCase() || p.brand.toLowerCase() === brand.id.toLowerCase()).length;

              return (
                <button
                  key={brand.id}
                  onClick={() => onSelectBrand(brand.id)}
                  className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between h-24 relative overflow-hidden group ${
                    isSelected
                      ? "border-rose-600 bg-rose-50/80 ring-2 ring-rose-500/20 text-rose-950 font-bold"
                      : "border-gray-200 bg-white hover:border-rose-300 hover:shadow-md text-gray-800"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{brand.country}</span>
                    {brand.authenticSeal && (
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" title="Verified Authentic Brand" />
                    )}
                  </div>
                  <div className="text-xs sm:text-sm font-bold truncate group-hover:text-rose-600 transition-colors">
                    {brand.name}
                  </div>
                  <div className="text-[10px] text-gray-500 font-medium">{pCount || brand.featuredProductCount} Products</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Brand Products Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              {activeBrand ? `${activeBrand.name} Products (${brandProducts.length})` : `All Brand Products (${brandProducts.length})`}
            </h2>
          </div>

          {brandProducts.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-gray-200">
              <p className="text-gray-500 text-sm font-medium">No products found for this brand yet.</p>
              <button
                onClick={() => onSelectBrand("all")}
                className="mt-4 px-4 py-2 bg-rose-600 text-white rounded-xl text-xs font-bold hover:bg-rose-700 transition-colors"
              >
                Explore All Brands
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {brandProducts.map((product) => (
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
  );
};
