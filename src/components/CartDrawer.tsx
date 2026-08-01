import React, { useState } from "react";
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  Truck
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
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end font-sans">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
        {/* Cart Header */}
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-gray-900" />
            <span className="font-bold text-lg text-gray-900 uppercase tracking-wide">Cart</span>
            <span className="bg-gray-100 text-gray-900 text-[10px] font-bold px-2 py-0.5 rounded">
              {items.reduce((sum, i) => sum + i.quantity, 0)}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-900 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="bg-gray-50 px-6 py-3 border-b border-gray-100 text-xs font-bold text-gray-700">
          {subtotal >= 3000 ? (
            <div className="flex items-center gap-2 text-green-700">
              <Truck className="w-4 h-4" />
              <span>You unlocked Free Express Shipping!</span>
            </div>
          ) : (
            <div>
              <div className="flex justify-between mb-1.5 text-[10px] font-bold text-gray-600 uppercase tracking-wider">
                <span>Add ₹{(3000 - subtotal).toLocaleString("en-IN")} for Free Delivery</span>
              </div>
              <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-gray-900 h-full transition-all duration-300"
                  style={{ width: `${Math.min(100, (subtotal / 3000) * 100)}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 divide-y divide-gray-100">
          {items.length === 0 ? (
            <div className="text-center py-20 space-y-4">
              <div className="w-16 h-16 bg-gray-50 text-gray-300 rounded-full flex items-center justify-center mx-auto">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="font-bold text-gray-900 text-base">Your cart is empty</p>
              <button
                onClick={onClose}
                className="px-6 py-2 bg-gray-900 text-white font-bold text-xs uppercase tracking-wider rounded hover:bg-black transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item, idx) => {
              const unitPrice = item.selectedVariant ? item.selectedVariant.price : item.product.price;
              return (
                <div key={`${item.product.id}-${item.selectedVariant?.id || "def"}-${idx}`} className="pt-6 first:pt-0 flex gap-4">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded bg-gray-50 border border-gray-100 shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">
                        {item.product.brand}
                      </span>
                      <h4 className="font-bold text-gray-900 text-xs leading-snug line-clamp-2 mt-0.5">
                        {item.product.name}
                      </h4>
                      {item.selectedVariant && (
                        <span className="text-[10px] text-gray-500 block mt-1">
                          Size: {item.selectedVariant.name}
                        </span>
                      )}
                    </div>

                    <div className="flex justify-between items-end mt-4">
                      <span className="font-bold text-gray-900 text-sm">
                        ₹{(unitPrice * item.quantity).toLocaleString("en-IN")}
                      </span>

                      <div className="flex items-center gap-4">
                        <div className="flex items-center border border-gray-200 rounded">
                          <button
                            onClick={() =>
                              onUpdateQuantity(item.product.id, item.selectedVariant?.id, -1)
                            }
                            className="px-2 py-1 text-gray-600 hover:bg-gray-50"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 py-1 text-xs font-bold text-gray-900 w-6 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              onUpdateQuantity(item.product.id, item.selectedVariant?.id, 1)
                            }
                            className="px-2 py-1 text-gray-600 hover:bg-gray-50"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.product.id, item.selectedVariant?.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors pb-1"
                        >
                          <Trash2 className="w-4 h-4" />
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
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Promo code (e.g. TISFY10)"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="flex-1 px-3 py-2 text-xs bg-white border border-gray-200 rounded focus:outline-none focus:border-gray-900 uppercase"
              />
              <button
                onClick={handleApplyCoupon}
                className="px-4 py-2 bg-gray-900 text-white text-xs font-bold uppercase tracking-wider rounded hover:bg-black transition-colors"
              >
                Apply
              </button>
            </div>
            {discountApplied && (
              <p className="text-[10px] text-green-700 font-bold mt-2 uppercase tracking-wider">
                 10% Discount Applied
              </p>
            )}
          </div>
        )}

        {/* Order Summary Footer */}
        {items.length > 0 && (
          <div className="p-6 bg-white border-t border-gray-200 space-y-4">
            <div className="space-y-2 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-gray-900">
                  ₹{subtotal.toLocaleString("en-IN")}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-green-700 font-bold">
                  <span>Discount</span>
                  <span>-₹{discountAmount.toLocaleString("en-IN")}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-bold text-gray-900">
                  {shippingFee === 0 ? "FREE" : `₹${shippingFee}`}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-gray-900 pt-3 border-t border-gray-100">
                <span className="uppercase tracking-wider">Total</span>
                <span>
                  ₹{grandTotal.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <button
              onClick={onProceedToCheckout}
              className="w-full py-3.5 bg-gray-900 hover:bg-black text-white rounded font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors"
            >
              <span>Checkout via WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
