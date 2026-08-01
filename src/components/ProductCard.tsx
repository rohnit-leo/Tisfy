import React from "react";
import { Star, Heart, Eye, ShoppingBag } from "lucide-react";
import { Product } from "../types";

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  onToggleCompare?: (product: Product) => void;
  isCompared?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}) => {
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <div className="group flex flex-col bg-white rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300 overflow-hidden relative">
      {/* Top Badges */}
      <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
        {discount > 0 && (
          <span className="bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-wide">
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
        className="absolute top-2 right-2 z-10 p-1.5 bg-white/90 rounded-full shadow-sm hover:scale-110 transition-transform"
        aria-label="Add to wishlist"
      >
        <Heart className={`w-3.5 h-3.5 ${isWishlisted ? "fill-red-500 text-red-500" : "text-gray-400"}`} />
      </button>

      {/* Product Image */}
      <div
        onClick={() => onQuickView(product)}
        className="cursor-pointer relative aspect-square bg-[#f9f9f9] overflow-hidden"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Quick View */}
        <div className="absolute inset-x-0 bottom-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity flex justify-center">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="w-full py-1.5 bg-white/95 text-gray-800 text-[10px] font-bold uppercase tracking-wide rounded-md shadow-sm hover:bg-gray-100 transition-colors flex items-center justify-center gap-1"
          >
            <Eye className="w-3 h-3" /> Quick View
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-3 flex flex-col flex-1">
        <div className="mb-1">
          <span className="text-gray-500 text-[10px] uppercase tracking-wider font-semibold">
            {product.brand}
          </span>
        </div>
        
        <h3
          onClick={() => onQuickView(product)}
          className="font-semibold text-gray-900 text-xs sm:text-sm line-clamp-2 cursor-pointer hover:text-blue-600 mb-2 leading-tight"
        >
          {product.name}
        </h3>

        <div className="flex items-center gap-1 mb-2">
          <div className="flex text-yellow-400">
            <Star className="w-3 h-3 fill-current" />
          </div>
          <span className="text-[10px] text-gray-600 font-medium">{product.rating} <span className="text-gray-400">({product.reviewCount})</span></span>
        </div>

        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex flex-col">
            <span className="font-bold text-gray-900 text-sm">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-[10px] text-gray-400 line-through">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>

          <button
            onClick={() => onAddToCart(product)}
            className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-gray-900 text-white rounded-full hover:bg-black transition-colors"
            title="Add to Cart"
          >
            <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
