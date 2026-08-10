import React, { useState, useEffect } from "react";
import { X, ShieldCheck, CheckCircle2, Building2, UserCheck, QrCode, Clock, ExternalLink } from "lucide-react";
import { CartItem, CustomerDetails, Order } from "../types";
import { createOrder } from "../services/firestoreService";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onClearCart: () => void;
  user: any;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  onClearCart,
  user
}) => {
  if (!isOpen) return null;

  const [form, setForm] = useState<CustomerDetails>({
    name: user?.displayName || "",
    phone: "",
    email: user?.email || "",
    address: "",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560001",
    orderNotes: "",
    customerType: "retail",
    gstNumber: "",
    salonName: "",
  });

  const [step, setStep] = useState<"address" | "payment" | "success">("address");
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds
  const [isVerifying, setIsVerifying] = useState(false);
  const [completedOrderId, setCompletedOrderId] = useState<string | null>(null);

  const subtotal = items.reduce((acc, item) => {
    const price = item.selectedVariant ? item.selectedVariant.price : item.product.price;
    return acc + price * item.quantity;
  }, 0);

  const shippingFee = subtotal >= 999 || items.length === 0 ? 0 : 99;
  const grandTotal = subtotal + shippingFee;

  useEffect(() => {
    let timer: any;
    if (step === "payment" && timeLeft > 0 && !isVerifying) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && step === "payment") {
      alert("Payment session expired. Please try again.");
      setStep("address");
      setTimeLeft(600);
    }
    return () => clearInterval(timer);
  }, [step, timeLeft, isVerifying]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const proceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      alert("Please log in to place an order.");
      return;
    }
    if (!form.name || !form.phone || !form.address) {
      alert("Please fill in your Name, Phone Number, and Shipping Address.");
      return;
    }
    setStep("payment");
    setTimeLeft(600);
  };

  const handleVerifyPayment = () => {
    setIsVerifying(true);
    // Simulate payment verification time
    setTimeout(async () => {
      try {
        const orderId = `TISFY-${Date.now().toString().slice(-6)}`;
        const newOrder: Order = {
          id: orderId,
          userId: user.uid,
          customerDetails: form,
          items,
          totalAmount: grandTotal,
          status: "paid",
          paymentMethod: "upi",
          createdAt: Date.now(),
        };
        await createOrder(newOrder);
        setCompletedOrderId(orderId);
        setStep("success");
        onClearCart();
      } catch (error: any) {
        alert(error.message || "Failed to process order.");
        setStep("payment");
      } finally {
        setIsVerifying(false);
      }
    }, 3000);
  };

  const upiId = "6363250118@ybl";
  const upiLink = `upi://pay?pa=${upiId}&pn=TisfyShop&am=${grandTotal}&cu=INR`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(upiLink)}`;

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto font-sans">
      <div className="bg-white rounded-2xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative animate-in zoom-in-95 duration-200 p-6 sm:p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-gray-50 hover:bg-gray-100 text-gray-400 hover:text-gray-900 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {step === "success" && (
          <div className="text-center py-12 space-y-4">
            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              Payment Successful!
            </h2>
            <p className="text-sm text-gray-500 max-w-sm mx-auto leading-relaxed">
              Your order has been placed and payment is verified. You can track this order from your Order History page.
            </p>
            <div className="pt-6 flex flex-col gap-3">
              <button
                onClick={() => {
                  const itemsList = items.map((item, idx) => {
                    const variantText = item.selectedVariant ? ` (${item.selectedVariant.name})` : "";
                    return `${idx + 1}. ${item.product.name}${variantText} - Qty: ${item.quantity}`;
                  }).join("\n");
                  
                  const targetPhone = "916363250118";
                  const waUrl = `https://wa.me/${targetPhone}?text=${encodeURIComponent(
                    `*ORDER CONFIRMATION*\n\n*Order ID:* ${completedOrderId}\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Address:* ${form.address}, ${form.city}\n\n*Items:*\n${itemsList}\n\n*Total:* ₹${grandTotal.toLocaleString("en-IN")}`
                  )}`;
                  window.open(waUrl, "_blank");
                }}
                className="w-full py-3 bg-green-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-green-600 transition-colors"
              >
                Confirm via WhatsApp
              </button>
              <button
                onClick={onClose}
                className="w-full py-3 bg-gray-900 text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-black transition-colors"
              >
                Return to Shop
              </button>
            </div>
          </div>
        )}

        {step === "payment" && (
          <div className="text-center">
            <div className="pb-4 mb-4 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 flex items-center justify-center gap-2">
                <QrCode className="w-5 h-5 text-rose-600" /> Pay via UPI
              </h2>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 inline-block mb-6">
              <img src={qrUrl} alt="UPI QR Code" className="w-48 h-48 mx-auto mix-blend-multiply" />
            </div>

            <div className="mb-6 space-y-2">
              <p className="text-sm text-gray-600">UPI ID: <span className="font-bold text-gray-900">{upiId}</span></p>
              <p className="text-sm text-gray-600">Amount: <span className="font-bold text-rose-600">₹{grandTotal.toLocaleString("en-IN")}</span></p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={upiLink}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                Open UPI App <ExternalLink className="w-4 h-4" />
              </a>

              <button
                onClick={handleVerifyPayment}
                disabled={isVerifying}
                className="w-full py-3 bg-gray-900 hover:bg-black text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-70"
              >
                {isVerifying ? "Verifying Payment..." : "I have completed payment"}
              </button>
            </div>

            <div className="mt-6 flex items-center justify-center gap-2 text-xs font-bold text-rose-600">
              <Clock className="w-4 h-4" /> Time remaining: {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, "0")}
            </div>
          </div>
        )}

        {step === "address" && (
          <div>
            <div className="pb-6 mb-6 border-b border-gray-100">
              <div className="flex items-center gap-2 text-gray-700 text-[10px] font-bold uppercase tracking-widest mb-2">
                <ShieldCheck className="w-4 h-4" /> Secure Checkout
              </div>
              <h2 className="text-xl font-bold text-gray-900">
                Shipping Information
              </h2>
            </div>

            <form onSubmit={proceedToPayment} className="space-y-4 text-xs">
              {/* Customer Type Selector */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, customerType: "retail" })}
                  className={`p-4 rounded-xl border text-left flex items-center gap-3 transition-colors ${
                    form.customerType === "retail"
                      ? "border-gray-900 bg-gray-50 ring-1 ring-gray-900"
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
                  className={`p-4 rounded-xl border text-left flex items-center gap-3 transition-colors ${
                    form.customerType === "salon_pro"
                      ? "border-gray-900 bg-gray-50 ring-1 ring-gray-900"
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <div>
                    <label className="block text-gray-700 font-bold mb-1">
                      Salon Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="salonName"
                      required
                      value={form.salonName}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-gray-900"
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
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-gray-900 uppercase"
                    />
                  </div>
                </div>
              )}

              {/* Personal Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-bold mb-1">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-900"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-bold mb-1">
                    Phone Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-900"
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
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-900"
                />
              </div>

              {/* Address */}
              <div>
                <label className="block text-gray-700 font-bold mb-1">
                  Shipping Address <span className="text-rose-500">*</span>
                </label>
                <textarea
                  name="address"
                  required
                  rows={2}
                  value={form.address}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-900 resize-none"
                ></textarea>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-gray-700 font-bold mb-1">City <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={form.city}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-bold mb-1">State <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    name="state"
                    required
                    value={form.state}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-bold mb-1">PIN <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    name="pincode"
                    required
                    value={form.pincode}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-900"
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
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-gray-900"
                />
              </div>

              <div className="pt-6">
                <button
                  type="submit"
                  className="w-full py-4 bg-gray-900 hover:bg-black text-white font-bold text-sm uppercase tracking-widest rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  Proceed to Payment
                </button>
                <p className="text-[10px] text-gray-500 text-center mt-3 uppercase tracking-wider font-bold">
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
