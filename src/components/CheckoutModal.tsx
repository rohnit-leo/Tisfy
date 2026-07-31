import React, { useState } from "react";
import { X, Phone, MessageSquare, ShieldCheck, CheckCircle2, Building2, UserCheck } from "lucide-react";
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
    const whatsappPayload = `🛍️ *NEW OFFICIAL ORDER - TISFY SHOP*
-----------------------------------
👤 *CUSTOMER DETAILS:*
• *Name:* ${form.name}
• *Phone:* ${form.phone}
• *Email:* ${form.email || "N/A"}
• *Customer Type:* ${form.customerType === "salon_pro" ? "Salon Professional / Owner" : "Retail Customer"}
${form.salonName ? `• *Salon Name:* ${form.salonName}\n` : ""}${form.gstNumber ? `• *GSTIN:* ${form.gstNumber}\n` : ""}
📍 *SHIPPING ADDRESS:*
${form.address}, ${form.city}, ${form.state} - ${form.pincode}
${form.orderNotes ? `• *Order Notes:* ${form.orderNotes}\n` : ""}
-----------------------------------
📦 *ORDERED PRODUCTS (${items.length} Items):*
${itemsListString}

-----------------------------------
💰 *ORDER SUMMARY:*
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
    <div className="fixed inset-0 z-50 bg-stone-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto font-sans">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-stone-200 relative animate-in zoom-in-95 duration-200 p-6 sm:p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {orderPlaced ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-stone-900">
              Order Dispatched to WhatsApp!
            </h2>
            <p className="text-xs text-stone-600 max-w-md mx-auto leading-relaxed">
              Your order payload has been formatted and opened on WhatsApp directed to{" "}
              <strong className="text-stone-900">6363250118</strong>. Please click "SEND" inside WhatsApp to finalize dispatch with our team.
            </p>
            <div className="pt-4 flex justify-center gap-3">
              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-stone-900 text-white font-semibold text-xs rounded-xl hover:bg-stone-800 transition-colors"
              >
                Return to Shop
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="pb-4 mb-6 border-b border-stone-200">
              <div className="flex items-center gap-2 text-amber-800 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" /> Seamless WhatsApp Checkout
              </div>
              <h2 className="font-serif text-2xl font-bold text-stone-900 mt-1">
                Customer & Shipping Details
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                No payment gateway required. All order details prefilled for direct WhatsApp delivery to 6363250118.
              </p>
            </div>

            <form onSubmit={handleSubmitCheckout} className="space-y-4 text-xs">
              {/* Customer Type Selector */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, customerType: "retail" })}
                  className={`p-3 rounded-xl border text-left flex items-center gap-2 font-semibold transition-all ${
                    form.customerType === "retail"
                      ? "border-amber-800 bg-amber-50 text-amber-950"
                      : "border-stone-200 text-stone-600 hover:border-stone-300"
                  }`}
                >
                  <UserCheck className="w-4 h-4 text-amber-700" />
                  <div>
                    <p className="text-xs font-bold">Personal / Retail</p>
                    <p className="text-[10px] text-stone-500 font-normal">Home salon care</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setForm({ ...form, customerType: "salon_pro" })}
                  className={`p-3 rounded-xl border text-left flex items-center gap-2 font-semibold transition-all ${
                    form.customerType === "salon_pro"
                      ? "border-amber-800 bg-amber-50 text-amber-950"
                      : "border-stone-200 text-stone-600 hover:border-stone-300"
                  }`}
                >
                  <Building2 className="w-4 h-4 text-amber-700" />
                  <div>
                    <p className="text-xs font-bold">Salon Pro / Wholesale</p>
                    <p className="text-[10px] text-stone-500 font-normal">GST Invoice & Bulk</p>
                  </div>
                </button>
              </div>

              {/* Salon Details if Salon Pro */}
              {form.customerType === "salon_pro" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-stone-50 rounded-xl border border-stone-200">
                  <div>
                    <label className="block text-stone-700 font-semibold mb-1">
                      Salon / Studio Name
                    </label>
                    <input
                      type="text"
                      name="salonName"
                      value={form.salonName}
                      onChange={handleInputChange}
                      placeholder="e.g. Studio Velvet Salon"
                      className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-700 font-semibold mb-1">
                      GSTIN (Optional for tax credit)
                    </label>
                    <input
                      type="text"
                      name="gstNumber"
                      value={form.gstNumber}
                      onChange={handleInputChange}
                      placeholder="e.g. 29ABCDE1234F1ZH"
                      className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                </div>
              )}

              {/* Personal Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Priya Sharma"
                    className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    Phone / WhatsApp Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleInputChange}
                    placeholder="e.g. 9876543210"
                    className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-700 font-semibold mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleInputChange}
                  placeholder="e.g. priya@example.com"
                  className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              {/* Address */}
              <div>
                <label className="block text-stone-700 font-semibold mb-1">
                  Complete Shipping Address <span className="text-rose-500">*</span>
                </label>
                <textarea
                  name="address"
                  required
                  rows={2}
                  value={form.address}
                  onChange={handleInputChange}
                  placeholder="Flat No, House Name, Street, Landmark"
                  className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
                ></textarea>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">City</label>
                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">State</label>
                  <input
                    type="text"
                    name="state"
                    value={form.state}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">PIN Code</label>
                  <input
                    type="text"
                    name="pincode"
                    value={form.pincode}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-700 font-semibold mb-1">
                  Order Notes / Special Delivery Instructions
                </label>
                <input
                  type="text"
                  name="orderNotes"
                  value={form.orderNotes}
                  onChange={handleInputChange}
                  placeholder="e.g. Call before delivery, fragility warning"
                  className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg focus:outline-none"
                />
              </div>

              {/* Order Total Overview */}
              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200/80 flex justify-between items-center text-xs">
                <div>
                  <span className="text-amber-900 font-bold block">
                    Order Total: ₹{grandTotal.toLocaleString("en-IN")} ({items.length} items)
                  </span>
                  <span className="text-[10px] text-amber-800">
                    Includes taxes & {shippingFee === 0 ? "Free Shipping" : "₹99 Delivery"}
                  </span>
                </div>
                <span className="text-[10px] bg-emerald-700 text-white font-bold px-2 py-1 rounded">
                  WhatsApp Direct
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-sm uppercase tracking-wider rounded-2xl shadow-xl flex items-center justify-center gap-2 transition-all mt-4"
              >
                <MessageSquare className="w-5 h-5" />
                Submit & Open WhatsApp Message (6363250118)
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
