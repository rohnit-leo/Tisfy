import React, { useState } from "react";
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ShieldCheck,
  Truck,
  Sparkles,
  Ticket
} from "lucide-react";
import { CartItem } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, variantId: string | undefined, delta: number) => void;
  onRemoveItem: (productId: string, variantId?: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const [couponCode, setCouponCode] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);

  const subtotal = items.reduce((acc, item) => {
    const itemPrice = item.selectedVariant ? item.selectedVariant.price : item.product.price;
    return acc + itemPrice * item.quantity;
  }, 0);

  const discountAmount = discountApplied ? Math.round(subtotal * 0.1) : 0;
  const shippingFee = subtotal >= 999 || items.length === 0 ? 0 : 99;
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingFee);

  const handleApplyCoupon = () => {
    if (couponCode.trim().toUpperCase() === "TISFY10" || couponCode.trim().toUpperCase() === "SALON10") {
      setDiscountApplied(true);
    } else {
      alert("Invalid code! Try 'TISFY10' for 10% off.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/60 backdrop-blur-xs flex justify-end font-sans">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
        {/* Cart Header */}
        <div className="p-6 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-800" />
            <span className="font-serif font-bold text-lg text-stone-900">Your Shopping Bag</span>
            <span className="bg-stone-900 text-amber-300 text-xs font-bold px-2 py-0.5 rounded-full">
              {items.reduce((sum, i) => sum + i.quantity, 0)}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-stone-700 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="bg-[#F5F2ED] px-6 py-3 border-b border-[#C5A059]/20 text-xs text-[#141414] font-bold">
          {subtotal >= 3000 ? (
            <div className="flex items-center gap-2 text-emerald-800">
              <Truck className="w-4 h-4 text-emerald-600" />
              <span>Congratulations! You unlocked Free Express Shipping!</span>
            </div>
          ) : (
            <div>
              <div className="flex justify-between mb-1 text-[11px] font-bold text-[#141414]">
                <span>Add ₹{(3000 - subtotal).toLocaleString("en-IN")} more for Free Delivery</span>
                <span>₹{subtotal.toLocaleString("en-IN")} / ₹3,000</span>
              </div>
              <div className="w-full bg-[#141414]/10 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-[#C5A059] h-full transition-all duration-300"
                  style={{ width: `${Math.min(100, (subtotal / 3000) * 100)}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 divide-y divide-stone-100">
          {items.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-16 h-16 bg-stone-100 text-stone-400 rounded-full flex items-center justify-center mx-auto">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <p className="font-serif font-semibold text-stone-800 text-base">Your Bag is Empty</p>
              <p className="text-xs text-stone-500 max-w-xs mx-auto">
                Explore our catalog of 100% authentic professional salon haircare, skincare & electronics.
              </p>
            </div>
          ) : (
            items.map((item, idx) => {
              const unitPrice = item.selectedVariant ? item.selectedVariant.price : item.product.price;
              return (
                <div key={`${item.product.id}-${item.selectedVariant?.id || "def"}-${idx}`} className="pt-4 first:pt-0 flex gap-4">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-16 object-cover rounded-xl border border-stone-200 shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-amber-800">
                        {item.product.brand}
                      </span>
                      <h4 className="font-serif font-semibold text-stone-900 text-xs leading-snug line-clamp-2">
                        {item.product.name}
                      </h4>
                      {item.selectedVariant && (
                        <span className="text-[10px] text-stone-500 block font-medium">
                          Variant: {item.selectedVariant.name}
                        </span>
                      )}
                    </div>

                    <div className="flex justify-between items-center mt-2">
                      <span className="font-serif font-bold text-stone-900 text-xs">
                        ₹{(unitPrice * item.quantity).toLocaleString("en-IN")}
                      </span>

                      <div className="flex items-center gap-3">
                        <div className="flex items-center border border-stone-200 rounded-lg bg-stone-50">
                          <button
                            onClick={() =>
                              onUpdateQuantity(item.product.id, item.selectedVariant?.id, -1)
                            }
                            className="px-2 py-0.5 text-stone-600 hover:bg-stone-200"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 py-0.5 text-xs font-bold text-stone-900">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              onUpdateQuantity(item.product.id, item.selectedVariant?.id, 1)
                            }
                            className="px-2 py-0.5 text-stone-600 hover:bg-stone-200"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.product.id, item.selectedVariant?.id)}
                          className="text-stone-400 hover:text-rose-600 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Promo Code Section */}
        {items.length > 0 && (
          <div className="px-6 py-3 bg-stone-50 border-t border-stone-200">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Enter promo code (e.g. TISFY10)"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="flex-1 px-3 py-1.5 text-xs bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
              <button
                onClick={handleApplyCoupon}
                className="px-3 py-1.5 bg-stone-900 text-white text-xs font-semibold rounded-lg hover:bg-stone-800 transition-colors"
              >
                Apply
              </button>
            </div>
            {discountApplied && (
              <p className="text-[11px] text-emerald-700 font-bold mt-1">
                 10% Special Discount Applied!
              </p>
            )}
          </div>
        )}

        {/* Order Summary Footer & WhatsApp Checkout Trigger */}
        {items.length > 0 && (
          <div className="p-6 bg-white border-t border-black/5 space-y-3">
            <div className="space-y-1.5 text-xs text-[#141414]/70">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-[#141414]">
                  ₹{subtotal.toLocaleString("en-IN")}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>Promo Discount (10%)</span>
                  <span>-₹{discountAmount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping Fee</span>
                <span className="font-bold text-[#141414]">
                  {shippingFee === 0 ? "FREE" : `₹${shippingFee}`}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-[#141414] pt-2 border-t border-black/5">
                <span>Grand Total</span>
                <span className="font-serif text-lg text-[#C5A059]">
                  ₹{grandTotal.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <button
              onClick={onProceedToCheckout}
              className="w-full py-3.5 bg-[#C5A059] hover:bg-[#B38F48] text-[#141414] rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <span>Proceed to WhatsApp Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-[10px] text-center text-[#141414]/60 font-bold">
              Secure order dispatch directly via TISFY SHOP WhatsApp Helpline (6363250118)
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
