import React, { useState } from "react";
import { X, MessageSquare, ShieldCheck, CheckCircle2, Building2, UserCheck } from "lucide-react";
import { CartItem, CustomerDetails } from "../types";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onClearCart: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  onClearCart,
}) => {
  if (!isOpen) return null;

  const [form, setForm] = useState<CustomerDetails>({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560001",
    orderNotes: "",
    customerType: "retail",
    gstNumber: "",
    salonName: "",
  });

  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = items.reduce((acc, item) => {
    const price = item.selectedVariant ? item.selectedVariant.price : item.product.price;
    return acc + price * item.quantity;
  }, 0);

  const shippingFee = subtotal >= 999 || items.length === 0 ? 0 : 99;
  const grandTotal = subtotal + shippingFee;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmitCheckout = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.phone || !form.address) {
      alert("Please fill in your Name, Phone Number, and Shipping Address.");
      return;
    }

    // Build Product List Payload
    const itemsListString = items
      ? items
          .map((item, index) => {
            const variantText = item.selectedVariant ? ` (${item.selectedVariant.name})` : "";
            const unitPrice = item.selectedVariant ? item.selectedVariant.price : item.product.price;
            return `${index + 1}. *${item.product.name}*${variantText} \n   Qty: ${item.quantity} x ₹${unitPrice.toLocaleString("en-IN")} = ₹${(unitPrice * item.quantity).toLocaleString("en-IN")}`;
          })
          .join("\n\n")
      : "";

    // Build Formatted WhatsApp Message
    const whatsappPayload = `*NEW OFFICIAL ORDER - TISFY SHOP*
-----------------------------------
*CUSTOMER DETAILS:*
• *Name:* ${form.name}
• *Phone:* ${form.phone}
• *Email:* ${form.email || "N/A"}
• *Customer Type:* ${form.customerType === "salon_pro" ? "Salon Professional / Owner" : "Retail Customer"}
${form.salonName ? `• *Salon Name:* ${form.salonName}\n` : ""}${form.gstNumber ? `• *GSTIN:* ${form.gstNumber}\n` : ""}
*SHIPPING ADDRESS:*
${form.address}, ${form.city}, ${form.state} - ${form.pincode}
${form.orderNotes ? `• *Order Notes:* ${form.orderNotes}\n` : ""}
-----------------------------------
*ORDERED PRODUCTS (${items.length} Items):*
${itemsListString}

-----------------------------------
*ORDER SUMMARY:*
• *Subtotal:* ₹${subtotal.toLocaleString("en-IN")}
• *Shipping:* ${shippingFee === 0 ? "FREE EXPRESS DELIVERY" : `₹${shippingFee}`}
• *GRAND TOTAL:* ₹${grandTotal.toLocaleString("en-IN")}
-----------------------------------
*Target WhatsApp Helpline:* +91 6363250118
Thank you for ordering with TISFY SHOP!`;

    // Save Order Record to LocalStorage
    try {
      const existingOrders = JSON.parse(localStorage.getItem("tisfy_orders") || "[]");
      const newOrder = {
        orderId: `TISFY-${Date.now().toString().slice(-6)}`,
        date: new Date().toLocaleDateString("en-IN"),
        items,
        total: grandTotal,
        customerName: form.name,
      };
      localStorage.setItem("tisfy_orders", JSON.stringify([newOrder, ...existingOrders]));
    } catch (err) {
      console.error("Order save err", err);
    }

    // Direct WhatsApp Link
    const targetPhone = "916363250118";
    const waUrl = `https://wa.me/${targetPhone}?text=${encodeURIComponent(whatsappPayload)}`;

    setOrderPlaced(true);
    onClearCart();

    // Trigger WhatsApp Window
    window.open(waUrl, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto font-sans">
      <div className="bg-white rounded max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative animate-in zoom-in-95 duration-200 p-6 sm:p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-gray-50 hover:bg-gray-100 text-gray-400 hover:text-gray-900 rounded transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {orderPlaced ? (
          <div className="text-center py-12 space-y-4">
            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">
              Order Ready for WhatsApp
            </h2>
            <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
              Your order details have been formatted and opened on WhatsApp directed to{" "}
              <strong className="text-gray-900">6363250118</strong>. Please click "SEND" to finalize your purchase.
            </p>
            <div className="pt-6">
              <button
                onClick={onClose}
                className="px-8 py-3 bg-gray-900 text-white font-bold text-xs uppercase tracking-wider rounded hover:bg-black transition-colors"
              >
                Return to Shop
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="pb-6 mb-6 border-b border-gray-100">
              <div className="flex items-center gap-2 text-green-700 text-[10px] font-bold uppercase tracking-widest mb-2">
                <ShieldCheck className="w-4 h-4" /> Secure WhatsApp Checkout
              </div>
              <h2 className="text-xl font-bold text-gray-900">
                Shipping Information
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Enter your details to generate your WhatsApp order payload.
              </p>
            </div>

            <form onSubmit={handleSubmitCheckout} className="space-y-4 text-xs">
              {/* Customer Type Selector */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, customerType: "retail" })}
                  className={`p-4 rounded border text-left flex items-center gap-3 transition-colors ${
                    form.customerType === "retail"
                      ? "border-gray-900 bg-gray-50"
                      : "border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  <UserCheck className={`w-5 h-5 ${form.customerType === "retail" ? "text-gray-900" : "text-gray-400"}`} />
                  <div>
                    <p className={`font-bold ${form.customerType === "retail" ? "text-gray-900" : "text-gray-600"}`}>Personal</p>
                    <p className="text-[10px] text-gray-500 mt-0.5">Home use</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setForm({ ...form, customerType: "salon_pro" })}
                  className={`p-4 rounded border text-left flex items-center gap-3 transition-colors ${
                    form.customerType === "salon_pro"
                      ? "border-gray-900 bg-gray-50"
                      : "border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  <Building2 className={`w-5 h-5 ${form.customerType === "salon_pro" ? "text-gray-900" : "text-gray-400"}`} />
                  <div>
                    <p className={`font-bold ${form.customerType === "salon_pro" ? "text-gray-900" : "text-gray-600"}`}>Salon Pro</p>
                    <p className="text-[10px] text-gray-500 mt-0.5">Wholesale</p>
                  </div>
                </button>
              </div>

              {/* Salon Details if Salon Pro */}
              {form.customerType === "salon_pro" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-gray-50 rounded border border-gray-100">
                  <div>
                    <label className="block text-gray-700 font-bold mb-1">
                      Salon Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="salonName"
                      required
                      value={form.salonName}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded focus:outline-none focus:border-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-bold mb-1">
                      GSTIN <span className="text-gray-400 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      name="gstNumber"
                      value={form.gstNumber}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded focus:outline-none focus:border-gray-900 uppercase"
                    />
                  </div>
                </div>
              )}

              {/* Personal Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-bold mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-200 rounded focus:outline-none focus:border-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-bold mb-1">
                    Phone / WhatsApp <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-200 rounded focus:outline-none focus:border-gray-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">
                  Email <span className="text-gray-400 font-normal">(Optional)</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-200 rounded focus:outline-none focus:border-gray-900"
                />
              </div>

              {/* Address */}
              <div>
                <label className="block text-gray-700 font-bold mb-1">
                  Shipping Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="address"
                  required
                  rows={2}
                  value={form.address}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-200 rounded focus:outline-none focus:border-gray-900 resize-none"
                ></textarea>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-gray-700 font-bold mb-1">City <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={form.city}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-200 rounded focus:outline-none focus:border-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-bold mb-1">State <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="state"
                    required
                    value={form.state}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-200 rounded focus:outline-none focus:border-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-bold mb-1">PIN <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="pincode"
                    required
                    value={form.pincode}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-200 rounded focus:outline-none focus:border-gray-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">
                  Order Notes <span className="text-gray-400 font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  name="orderNotes"
                  value={form.orderNotes}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-200 rounded focus:outline-none focus:border-gray-900"
                />
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  className="w-full py-4 bg-green-500 hover:bg-green-600 text-white font-bold text-sm uppercase tracking-widest rounded flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  Proceed via WhatsApp
                </button>
                <p className="text-[10px] text-gray-500 text-center mt-3 uppercase tracking-wider">
                  Total: ₹{grandTotal.toLocaleString("en-IN")} • {items.length} Items
                </p>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
