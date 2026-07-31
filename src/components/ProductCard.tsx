import React from "react";
import { Star, Heart, Eye, ShoppingBag, ShieldCheck, Check } from "lucide-react";
import { Product } from "../types";

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  onToggleCompare: (product: Product) => void;
  isCompared: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onToggleCompare,
  isCompared,
}) => {
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <div className="group bg-[#FDFCFB] rounded-2xl border border-black/10 hover:border-[#C5A059] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden relative">
      {/* Top Badges Overlay */}
      <div className="absolute top-3 left-3 right-3 z-10 flex justify-between items-start pointer-events-none">
        <div className="flex flex-col gap-1">
          {product.isSalonExclusive && (
            <span className="bg-[#141414]/90 text-[#C5A059] text-[9px] font-bold px-2.5 py-0.5 rounded-full backdrop-blur-xs tracking-widest uppercase border border-[#C5A059]/30">
              Salon Exclusive
            </span>
          )}
          {discount > 0 && (
            <span className="bg-[#C5A059]/15 text-[#8F6F2C] text-[9px] font-bold px-2 py-0.5 rounded-full border border-[#C5A059]/30 uppercase tracking-wider">
              {discount}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`pointer-events-auto p-2 rounded-full backdrop-blur-md transition-all shadow-sm ${
            isWishlisted
              ? "bg-rose-50 text-rose-600 border border-rose-200"
              : "bg-white/80 text-stone-600 hover:text-stone-900 hover:bg-white"
          }`}
          aria-label="Add to wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current text-rose-600" : ""}`} />
        </button>
      </div>

      {/* Product Image Section */}
      <div
        onClick={() => onQuickView(product)}
        className="cursor-pointer relative aspect-4/3 sm:aspect-square bg-[#F5F2ED] overflow-hidden"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />

        {/* Quick View Floating Action Overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="px-4 py-2 bg-white/95 text-[#141414] text-[11px] font-bold uppercase tracking-wider rounded-full shadow-md hover:bg-[#141414] hover:text-white transition-all flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0"
          >
            <Eye className="w-3.5 h-3.5" /> Quick View
          </button>
        </div>
      </div>

      {/* Product Information Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3 font-sans">
        <div>
          {/* Brand Name & Compare Toggle */}
          <div className="flex justify-between items-center text-[10px] uppercase tracking-widest font-bold mb-1">
            <span className="text-[#C5A059] flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-[#C5A059]" /> {product.brand}
            </span>
            <label className="flex items-center gap-1 cursor-pointer hover:text-[#141414] text-[10px] lowercase text-[#141414]/60">
              <input
                type="checkbox"
                checked={isCompared}
                onChange={() => onToggleCompare(product)}
                className="rounded text-[#C5A059] focus:ring-[#C5A059] w-3 h-3"
              />
              <span>compare</span>
            </label>
          </div>

          {/* Product Name */}
          <h3
            onClick={() => onQuickView(product)}
            className="font-serif font-bold text-[#141414] text-sm sm:text-base leading-snug line-clamp-2 hover:text-[#C5A059] cursor-pointer transition-colors"
          >
            {product.name}
          </h3>

          {/* Rating Stars & Reviews */}
          <div className="flex items-center gap-1.5 mt-2">
            <div className="flex items-center text-[#C5A059]">
              <Star className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="text-xs font-bold text-[#141414]">{product.rating}</span>
            <span className="text-[11px] text-[#141414]/50">({product.reviewCount})</span>
          </div>
        </div>

        {/* Pricing & Add to Cart Action */}
        <div className="pt-2 border-t border-black/5 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif text-lg font-bold text-[#141414]">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-[#141414]/40 line-through">
                  ₹{product.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>
            <p className="text-[10px] text-emerald-800 font-medium">In Stock • 100% Authentic</p>
          </div>

          <button
            onClick={() => onAddToCart(product)}
            className="p-2.5 bg-[#141414] hover:bg-[#C5A059] text-white hover:text-[#141414] rounded-xl shadow-xs transition-colors"
            title="Add to Bag"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
