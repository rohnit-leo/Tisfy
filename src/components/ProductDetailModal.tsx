import React, { useState } from "react";
import {
  X,
  Star,
  ShieldCheck,
  ShoppingBag,
  Heart,
  MessageSquare,
} from "lucide-react";
import { Product, ProductVariant } from "../types";

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, selectedVariant?: ProductVariant, quantity?: number) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}) => {
  if (!product) return null;

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(
    product.variants?.[0]
  );
  const [selectedImage, setSelectedImage] = useState<string>(
    product.image
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<"overview" | "ingredients" | "howToUse" | "reviews">(
    "overview"
  );

  const currentPrice = selectedVariant ? selectedVariant.price : product.price;
  const currentOriginalPrice = selectedVariant ? selectedVariant.originalPrice : product.originalPrice;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative animate-in zoom-in-95 duration-200">
        {/* Close Modal Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 p-6 sm:p-8 gap-8">
          {/* Left Column: Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-50 rounded-lg overflow-hidden border border-gray-100">
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnails */}
            {product.galleryImages && product.galleryImages.length > 0 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                <button
                  onClick={() => setSelectedImage(product.image)}
                  className={`w-16 h-16 rounded-md overflow-hidden border-2 shrink-0 ${
                    selectedImage === product.image ? "border-gray-900" : "border-transparent"
                  }`}
                >
                  <img src={product.image} alt="" className="w-full h-full object-cover" />
                </button>
                {product.galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`w-16 h-16 rounded-md overflow-hidden border-2 shrink-0 ${
                      selectedImage === img ? "border-gray-900" : "border-transparent"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Product Info */}
          <div className="flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase font-bold tracking-widest text-gray-500">
                  {product.brand}
                </span>
                <span className="text-[10px] bg-green-100 text-green-800 font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                  In Stock
                </span>
              </div>

              <h1 className="text-2xl font-bold text-gray-900 leading-tight">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-bold text-gray-900">{product.rating} / 5.0</span>
                <span className="text-xs text-gray-500">({product.reviewCount} reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-2 pt-2 border-t border-gray-100">
                <span className="text-2xl font-bold text-gray-900">
                  ₹{currentPrice.toLocaleString("en-IN")}
                </span>
                {currentOriginalPrice > currentPrice && (
                  <span className="text-sm text-gray-400 line-through">
                    ₹{currentOriginalPrice.toLocaleString("en-IN")}
                  </span>
                )}
              </div>

              {/* Variants */}
              {product.variants && product.variants.length > 0 && (
                <div className="pt-2">
                  <label className="block text-[10px] font-bold text-gray-900 uppercase tracking-wider mb-2">
                    Size / Variant
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v) => (
                      <button
                        key={v.id}
                        onClick={() => setSelectedVariant(v)}
                        className={`px-4 py-2 rounded text-xs font-semibold border transition-all ${
                          selectedVariant?.id === v.id
                            ? "bg-gray-900 text-white border-gray-900"
                            : "bg-white text-gray-700 border-gray-300 hover:border-gray-900"
                        }`}
                      >
                        {v.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Tabs */}
              <div className="border-b border-gray-200 flex gap-6 pt-4 text-[11px] font-bold uppercase tracking-wider">
                <button
                  onClick={() => setActiveTab("overview")}
                  className={`pb-2 border-b-2 ${
                    activeTab === "overview"
                      ? "border-gray-900 text-gray-900"
                      : "border-transparent text-gray-500 hover:text-gray-900"
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab("ingredients")}
                  className={`pb-2 border-b-2 ${
                    activeTab === "ingredients"
                      ? "border-gray-900 text-gray-900"
                      : "border-transparent text-gray-500 hover:text-gray-900"
                  }`}
                >
                  Ingredients
                </button>
                <button
                  onClick={() => setActiveTab("howToUse")}
                  className={`pb-2 border-b-2 ${
                    activeTab === "howToUse"
                      ? "border-gray-900 text-gray-900"
                      : "border-transparent text-gray-500 hover:text-gray-900"
                  }`}
                >
                  How To Use
                </button>
              </div>

              {/* Tab Content */}
              <div className="py-2 text-xs text-gray-600 leading-relaxed min-h-[100px]">
                {activeTab === "overview" && (
                  <div className="space-y-2">
                    <p>{product.description}</p>
                  </div>
                )}

                {activeTab === "ingredients" && (
                  <div className="space-y-2">
                    <ul className="list-disc list-inside space-y-1 text-gray-600">
                      {product.keyIngredients.map((ing, i) => (
                        <li key={i}>{ing}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeTab === "howToUse" && (
                  <div className="space-y-2">
                    <ol className="list-decimal list-inside space-y-1.5">
                      {product.howToUse.map((step, i) => (
                        <li key={i} className="text-gray-700">{step}</li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4 border-t border-gray-100">
              <div className="flex items-center gap-3">
                {/* Quantity Control */}
                <div className="flex items-center border border-gray-300 rounded bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-3 text-gray-700 hover:bg-gray-50"
                  >
                    -
                  </button>
                  <span className="px-2 py-3 text-sm font-bold text-gray-900 min-w-[32px] text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-3 text-gray-700 hover:bg-gray-50"
                  >
                    +
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={() => {
                    onAddToCart(product, selectedVariant, quantity);
                    onClose();
                  }}
                  className="flex-1 py-3 bg-gray-900 hover:bg-black text-white rounded font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                >
                  Add to Cart
                </button>

                {/* Wishlist Toggle */}
                <button
                  onClick={() => onToggleWishlist(product)}
                  className={`p-3 rounded border transition-all ${
                    isWishlisted
                      ? "bg-red-50 text-red-500 border-red-200"
                      : "border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`} />
                </button>
              </div>

              {/* WhatsApp Quick Product Enquiry */}
              <a
                href={`https://wa.me/916363250118?text=${encodeURIComponent(
                  `Hello TISFY SHOP, I have a query about: ${product.name} (ID: ${product.id}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 bg-green-50 hover:bg-green-100 text-green-900 border border-green-200 rounded font-bold text-xs uppercase tracking-wide flex items-center justify-center gap-2 transition-colors mt-2"
              >
                <MessageSquare className="w-4 h-4 text-green-600" />
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};