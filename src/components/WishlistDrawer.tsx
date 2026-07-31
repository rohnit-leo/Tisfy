import React from "react";
import { X, Heart, Trash2, ShoppingBag } from "lucide-react";
import { Product } from "../types";

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: Product[];
  onRemoveFromWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onRemoveFromWishlist,
  onAddToCart,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex justify-end font-sans">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
        <div className="p-6 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-600 fill-current" />
            <span className="font-serif font-bold text-lg text-stone-900">Saved Wishlist</span>
            <span className="bg-rose-100 text-rose-800 text-xs font-bold px-2 py-0.5 rounded-full">
              {items.length}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-stone-700 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 divide-y divide-stone-100">
          {items.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-16 h-16 bg-rose-50 text-rose-300 rounded-full flex items-center justify-center mx-auto">
                <Heart className="w-8 h-8" />
              </div>
              <p className="font-serif font-semibold text-stone-800 text-base">No Saved Items Yet</p>
              <p className="text-xs text-stone-500 max-w-xs mx-auto">
                Tap the heart icon on any product to save it to your personal beauty wishlist.
              </p>
            </div>
          ) : (
            items.map((product) => (
              <div key={product.id} className="pt-4 first:pt-0 flex gap-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-16 h-16 object-cover rounded-xl border border-stone-200 shrink-0"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-amber-800">
                      {product.brand}
                    </span>
                    <h4 className="font-serif font-semibold text-stone-900 text-xs leading-snug line-clamp-2">
                      {product.name}
                    </h4>
                  </div>

                  <div className="flex justify-between items-center mt-2">
                    <span className="font-serif font-bold text-stone-900 text-xs">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          onAddToCart(product);
                          onRemoveFromWishlist(product);
                        }}
                        className="px-2.5 py-1 bg-stone-900 hover:bg-amber-800 text-white text-xs font-semibold rounded-lg flex items-center gap-1 transition-colors"
                      >
                        <ShoppingBag className="w-3 h-3 text-amber-300" /> Move to Bag
                      </button>

                      <button
                        onClick={() => onRemoveFromWishlist(product)}
                        className="text-stone-400 hover:text-rose-600 transition-colors p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
