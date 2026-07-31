import React, { useState } from "react";
import {
  X,
  Star,
  ShieldCheck,
  ShoppingBag,
  Heart,
  CheckCircle2,
  Sparkles,
  MessageSquare,
  Truck,
  RotateCcw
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
    <div className="fixed inset-0 z-50 bg-stone-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto font-sans">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200 relative animate-in zoom-in-95 duration-200">
        {/* Close Modal Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 p-6 sm:p-8 gap-8">
          {/* Left Column: Image Gallery & Before/After */}
          <div className="space-y-4">
            <div className="aspect-square bg-stone-50 rounded-2xl overflow-hidden border border-stone-200/80">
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
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 ${
                    selectedImage === product.image ? "border-amber-600" : "border-stone-200"
                  }`}
                >
                  <img src={product.image} alt="" className="w-full h-full object-cover" />
                </button>
                {product.galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 ${
                      selectedImage === img ? "border-amber-600" : "border-stone-200"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Authenticity Guarantee Card */}
            <div className="p-3 bg-amber-50/80 rounded-xl border border-amber-200/80 flex items-center gap-3 text-xs text-amber-950">
              <ShieldCheck className="w-5 h-5 text-amber-700 shrink-0" />
              <div>
                <p className="font-semibold">100% Verified Authentic Stock</p>
                <p className="text-[11px] text-amber-800">
                  Imported directly with official manufacturer batch code seal.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Product Info & Purchase Form */}
          <div className="flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase font-bold tracking-widest text-amber-800 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> {product.brand}
                </span>
                <span className="text-xs bg-emerald-100 text-emerald-800 font-semibold px-2.5 py-0.5 rounded-full">
                  In Stock ({product.stockCount || 50} units left)
                </span>
              </div>

              <h1 className="font-serif text-2xl font-bold text-stone-900 leading-snug">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-bold text-stone-800">{product.rating} / 5.0</span>
                <span className="text-xs text-stone-400">({product.reviewCount} verified reviews)</span>
              </div>

              {/* Price Display */}
              <div className="flex items-baseline gap-2 pt-2">
                <span className="font-serif text-2xl font-bold text-stone-900">
                  ₹{currentPrice.toLocaleString("en-IN")}
                </span>
                {currentOriginalPrice > currentPrice && (
                  <span className="text-sm text-stone-400 line-through">
                    ₹{currentOriginalPrice.toLocaleString("en-IN")}
                  </span>
                )}
                <span className="text-xs text-emerald-700 font-semibold">
                  Save ₹{(currentOriginalPrice - currentPrice).toLocaleString("en-IN")}
                </span>
              </div>

              {/* Variant Selection if available */}
              {product.variants && product.variants.length > 0 && (
                <div className="pt-2">
                  <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                    Select Size / Variant
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v) => (
                      <button
                        key={v.id}
                        onClick={() => setSelectedVariant(v)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                          selectedVariant?.id === v.id
                            ? "bg-stone-900 text-white border-stone-900 shadow-sm"
                            : "bg-white text-stone-700 border-stone-200 hover:border-stone-400"
                        }`}
                      >
                        {v.name} - ₹{v.price}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Interactive Tabs */}
              <div className="border-b border-stone-200 flex gap-4 pt-4 text-xs font-semibold">
                <button
                  onClick={() => setActiveTab("overview")}
                  className={`pb-2 border-b-2 ${
                    activeTab === "overview"
                      ? "border-amber-800 text-amber-900"
                      : "border-transparent text-stone-500 hover:text-stone-800"
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab("ingredients")}
                  className={`pb-2 border-b-2 ${
                    activeTab === "ingredients"
                      ? "border-amber-800 text-amber-900"
                      : "border-transparent text-stone-500 hover:text-stone-800"
                  }`}
                >
                  Active Ingredients
                </button>
                <button
                  onClick={() => setActiveTab("howToUse")}
                  className={`pb-2 border-b-2 ${
                    activeTab === "howToUse"
                      ? "border-amber-800 text-amber-900"
                      : "border-transparent text-stone-500 hover:text-stone-800"
                  }`}
                >
                  Salon Protocol
                </button>
                <button
                  onClick={() => setActiveTab("reviews")}
                  className={`pb-2 border-b-2 ${
                    activeTab === "reviews"
                      ? "border-amber-800 text-amber-900"
                      : "border-transparent text-stone-500 hover:text-stone-800"
                  }`}
                >
                  Reviews
                </button>
              </div>

              {/* Tab Content Body */}
              <div className="py-2 text-xs text-stone-600 leading-relaxed min-h-[100px]">
                {activeTab === "overview" && (
                  <div className="space-y-2">
                    <p>{product.description}</p>
                    <div className="pt-2">
                      <p className="font-semibold text-stone-900 mb-1">Key Salon Benefits:</p>
                      <ul className="list-disc list-inside space-y-1 text-stone-600">
                        {product.benefits.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {activeTab === "ingredients" && (
                  <div className="space-y-2">
                    <p className="font-semibold text-stone-900">Formulated Actives:</p>
                    <div className="space-y-1.5">
                      {product.keyIngredients.map((ing, i) => (
                        <div key={i} className="p-2 bg-stone-50 rounded-lg border border-stone-200/80">
                          <span className="font-semibold text-stone-800">• {ing}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "howToUse" && (
                  <div className="space-y-2">
                    <p className="font-semibold text-stone-900">Stylist Application Steps:</p>
                    <ol className="list-decimal list-inside space-y-1.5">
                      {product.howToUse.map((step, i) => (
                        <li key={i} className="text-stone-700">{step}</li>
                      ))}
                    </ol>
                  </div>
                )}

                {activeTab === "reviews" && (
                  <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                    {product.reviewsList && product.reviewsList.length > 0 ? (
                      product.reviewsList.map((r) => (
                        <div key={r.id} className="p-3 bg-stone-50 rounded-xl border border-stone-200/80 space-y-1">
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-stone-900">{r.userName}</span>
                            <span className="text-[10px] text-stone-400">{r.date}</span>
                          </div>
                          {r.verifiedPro && (
                            <span className="text-[10px] bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-semibold inline-block">
                              ✓ {r.userRole || "Verified Beauty Specialist"}
                            </span>
                          )}
                          <p className="text-stone-600 text-xs mt-1">{r.comment}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-stone-400 italic">No customer reviews yet. Be the first to review!</p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4 border-t border-stone-200">
              <div className="flex items-center gap-3">
                {/* Quantity Control */}
                <div className="flex items-center border border-stone-300 rounded-xl overflow-hidden bg-stone-50">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-stone-700 hover:bg-stone-200"
                  >
                    -
                  </button>
                  <span className="px-3 py-2 text-xs font-bold text-stone-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 text-stone-700 hover:bg-stone-200"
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
                  className="flex-1 py-3 bg-[#C5A059] hover:bg-[#B38F48] text-[#141414] rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <ShoppingBag className="w-4 h-4 text-[#141414]" /> Add to Bag
                </button>

                {/* Wishlist Toggle */}
                <button
                  onClick={() => onToggleWishlist(product)}
                  className={`p-3 rounded-xl border transition-all ${
                    isWishlisted
                      ? "bg-rose-50 text-rose-600 border-rose-200"
                      : "border-stone-200 text-stone-700 hover:bg-stone-100"
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`} />
                </button>
              </div>

              {/* WhatsApp Quick Product Enquiry Button */}
              <a
                href={`https://wa.me/916363250118?text=${encodeURIComponent(
                  `Hello TISFY SHOP, I have a query about: ${product.name} (ID: ${product.id}). Is this available for salon bulk order?`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300/80 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                Ask Beauty Specialist on WhatsApp (6363250118)
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
