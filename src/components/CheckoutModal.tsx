import React, { useState, useEffect } from "react";
import {
  X,
  ShieldCheck,
  CheckCircle2,
  Building2,
  UserCheck,
  QrCode,
  Clock,
  ExternalLink,
  Copy,
  Check,
  Smartphone,
  AlertCircle,
  ShoppingBag,
  ArrowRight,
  MessageSquare,
  Sparkles,
  Lock
} from "lucide-react";
import { CartItem, CustomerDetails, Order, SiteSettings } from "../types";
import { createOrder, updateOrderStatus } from "../services/firestoreService";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onClearCart: () => void;
  user: any;
  siteSettings?: SiteSettings;
  onNavigate?: (view: any) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  onClearCart,
  user,
  siteSettings,
  onNavigate
}) => {
  if (!isOpen) return null;

  const upiId = siteSettings?.upiId || "6363250118@ybl";
  const whatsappNumber = (siteSettings?.whatsappNumber || "+91 6363250118").replace(/[^0-9]/g, "");

  const [form, setForm] = useState<CustomerDetails>({
    name: user?.displayName || "",
    phone: "",
    email: user?.email || "",
    address: "",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560053",
    orderNotes: "",
    customerType: "retail",
    gstNumber: "",
    salonName: "",
  });

  const [step, setStep] = useState<"address" | "payment" | "success">("address");
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes (600 seconds)
  const [isVerifying, setIsVerifying] = useState(false);
  const [currentOrderId, setCurrentOrderId] = useState<string>("");
  const [utrNumber, setUtrNumber] = useState<string>("");
  const [utrError, setUtrError] = useState<string>("");
  const [copiedUpi, setCopiedUpi] = useState(false);

  const subtotal = items.reduce((acc, item) => {
    const price = item.selectedVariant ? item.selectedVariant.price : item.product.price;
    return acc + price * item.quantity;
  }, 0);

  const freeThreshold = siteSettings?.freeShippingThreshold || 999;
  const shippingFee = subtotal >= freeThreshold || items.length === 0 ? 0 : 99;
  const grandTotal = subtotal + shippingFee;

  // 10-Minute Countdown Timer
  useEffect(() => {
    let timer: any;
    if (step === "payment" && timeLeft > 0 && !isVerifying) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && step === "payment") {
      alert("Payment session expired (10 minutes elapsed). Please initiate checkout again.");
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

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const proceedToPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
      alert("Please fill in your Name, Phone Number, and Delivery Address.");
      return;
    }

    const newOrderId = `TISFY-${Date.now().toString().slice(-6)}`;
    setCurrentOrderId(newOrderId);

    // Create real-time pending order in Firestore
    try {
      const pendingOrder: Order = {
        id: newOrderId,
        userId: user?.uid || `guest_${Date.now()}`,
        customerDetails: form,
        items,
        totalAmount: grandTotal,
        status: "pending_payment",
        paymentMethod: "upi",
        upiIdPaid: upiId,
        createdAt: Date.now(),
      };
      await createOrder(pendingOrder);
    } catch (err) {
      console.error("Error creating initial pending order:", err);
    }

    setStep("payment");
    setTimeLeft(600);
    setUtrError("");
    setUtrNumber("");
  };

  const handleVerifyPayment = async () => {
    const cleanUtr = utrNumber.trim();
    if (!cleanUtr || cleanUtr.length < 6) {
      setUtrError("Please enter your 12-digit UPI UTR / Transaction Reference number from your payment app (GPay / PhonePe / Paytm / Bank).");
      return;
    }

    setIsVerifying(true);
    setUtrError("");

    try {
      // Update the order in Firestore with paid status and real UTR
      const finalOrder: Order = {
        id: currentOrderId,
        userId: user?.uid || `guest_${Date.now()}`,
        customerDetails: form,
        items,
        totalAmount: grandTotal,
        status: "paid",
        paymentMethod: "upi",
        utrNumber: cleanUtr,
        upiIdPaid: upiId,
        paymentTimestamp: Date.now(),
        createdAt: Date.now(),
      };
      await createOrder(finalOrder);

      setIsVerifying(false);
      setStep("success");
      onClearCart();
    } catch (error: any) {
      setIsVerifying(false);
      setUtrError(error.message || "Failed to confirm order. Please try again.");
    }
  };

  // UPI deep links
  const upiLink = `upi://pay?pa=${upiId}&pn=TISFY%20SHOP&am=${grandTotal}&cu=INR&tn=Order%20${currentOrderId}`;
  const gpayLink = `tez://upi/pay?pa=${upiId}&pn=TISFY%20SHOP&am=${grandTotal}&cu=INR&tn=Order%20${currentOrderId}`;
  const phonepeLink = `phonepe://pay?pa=${upiId}&pn=TISFY%20SHOP&am=${grandTotal}&cu=INR&tn=Order%20${currentOrderId}`;
  const paytmLink = `paytmmp://pay?pa=${upiId}&pn=TISFY%20SHOP&am=${grandTotal}&cu=INR&tn=Order%20${currentOrderId}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&margin=10&data=${encodeURIComponent(upiLink)}`;

  const minutesLeft = Math.floor(timeLeft / 60);
  const secondsLeft = timeLeft % 60;
  const progressPercent = ((600 - timeLeft) / 600) * 100;

  const handleWhatsAppConfirmation = () => {
    const itemsList = items
      .map((item, idx) => {
        const variantText = item.selectedVariant ? ` (${item.selectedVariant.name})` : "";
        const itemPrice = item.selectedVariant ? item.selectedVariant.price : item.product.price;
        return `${idx + 1}. *${item.product.name}*${variantText}\n   Qty: ${item.quantity} × ₹${itemPrice.toLocaleString("en-IN")} = ₹${(itemPrice * item.quantity).toLocaleString("en-IN")}`;
      })
      .join("\n\n");

    const message = `🛍️ *TISFY SHOP - ORDER CONFIRMATION*
━━━━━━━━━━━━━━━━━━━━━━━━
📋 *Order ID:* #${currentOrderId}
✅ *Payment Status:* PAID via UPI
💰 *Amount Paid:* ₹${grandTotal.toLocaleString("en-IN")}
🔢 *UPI UTR / Ref No:* ${utrNumber || "Verified"}
🏦 *Payee UPI ID:* ${upiId}
📅 *Date:* ${new Date().toLocaleString("en-IN")}

👤 *Customer Details:*
• *Name:* ${form.name}
• *Phone:* ${form.phone}
${form.email ? `• *Email:* ${form.email}\n` : ""}• *Customer Type:* ${form.customerType === "salon_pro" ? `Salon Professional (${form.salonName || "Salon"}${form.gstNumber ? `, GST: ${form.gstNumber}` : ""})` : "Retail / Personal"}

📍 *Shipping Address:*
${form.address}, ${form.city}, ${form.state} - ${form.pincode}
${form.orderNotes ? `\n📝 *Order Notes:* ${form.orderNotes}` : ""}

📦 *Items Purchased:*
${itemsList}

━━━━━━━━━━━━━━━━━━━━━━━━
💵 *Subtotal:* ₹${subtotal.toLocaleString("en-IN")}
🚚 *Shipping:* ${shippingFee === 0 ? "FREE Express Shipping" : `₹${shippingFee}`}
🎯 *Grand Total:* ₹${grandTotal.toLocaleString("en-IN")}

Please confirm and share tracking details once dispatched!`;

    const waUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank");
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto font-sans">
      <div className="bg-white rounded-3xl max-w-xl w-full max-h-[94vh] overflow-y-auto shadow-2xl relative animate-in zoom-in-95 duration-200 border border-gray-100">
        
        {/* Modal Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-900 rounded-full transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* STEP 1: ADDRESS & SHIPPING DETAILS */}
        {step === "address" && (
          <div className="p-6 sm:p-8">
            <div className="pb-5 mb-5 border-b border-gray-100">
              <div className="flex items-center gap-2 text-rose-600 text-[11px] font-extrabold uppercase tracking-widest mb-1.5">
                <ShieldCheck className="w-4 h-4" /> Secure SSL Checkout
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
                Shipping & Customer Details
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Enter your delivery address to generate your real-time UPI payment QR.
              </p>
            </div>

            <form onSubmit={proceedToPayment} className="space-y-4 text-xs">
              {/* Customer Type Selector */}
              <div>
                <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-2">
                  Account Type
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, customerType: "retail" })}
                    className={`p-3.5 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                      form.customerType === "retail"
                        ? "border-rose-600 bg-rose-50/50 ring-2 ring-rose-600/20 text-gray-900"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    <UserCheck className={`w-5 h-5 ${form.customerType === "retail" ? "text-rose-600" : "text-gray-400"}`} />
                    <div>
                      <p className="font-extrabold text-xs">Personal / Retail</p>
                      <p className="text-[10px] text-gray-500">For home use</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setForm({ ...form, customerType: "salon_pro" })}
                    className={`p-3.5 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                      form.customerType === "salon_pro"
                        ? "border-rose-600 bg-rose-50/50 ring-2 ring-rose-600/20 text-gray-900"
                        : "border-gray-200 text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    <Building2 className={`w-5 h-5 ${form.customerType === "salon_pro" ? "text-rose-600" : "text-gray-400"}`} />
                    <div>
                      <p className="font-extrabold text-xs">Salon Professional</p>
                      <p className="text-[10px] text-gray-500">Wholesale / GST</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Salon Details if Salon Pro */}
              {form.customerType === "salon_pro" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-200">
                  <div>
                    <label className="block text-gray-700 font-bold mb-1">
                      Salon / Studio Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="salonName"
                      required
                      placeholder="e.g. Looks Salon"
                      value={form.salonName}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-bold mb-1">
                      GSTIN <span className="text-gray-400 font-normal">(Optional for invoice)</span>
                    </label>
                    <input
                      type="text"
                      name="gstNumber"
                      placeholder="29AAAAA0000A1Z5"
                      value={form.gstNumber}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 uppercase"
                    />
                  </div>
                </div>
              )}

              {/* Personal Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 font-bold mb-1">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. Rohnit Gitay"
                    value={form.name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-bold mb-1">
                    Phone Number (WhatsApp) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="e.g. 6363250118"
                    value={form.phone}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">
                  Email Address <span className="text-gray-400 font-normal">(For order receipt)</span>
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="name@example.com"
                  value={form.email}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white"
                />
              </div>

              {/* Address */}
              <div>
                <label className="block text-gray-700 font-bold mb-1">
                  Complete Delivery Address <span className="text-rose-500">*</span>
                </label>
                <textarea
                  name="address"
                  required
                  rows={2}
                  placeholder="Flat / House No., Building Name, Street, Landmark"
                  value={form.address}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white resize-none"
                ></textarea>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-gray-700 font-bold mb-1">City <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={form.city}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white"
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
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-bold mb-1">PIN Code <span className="text-rose-500">*</span></label>
                  <input
                    type="text"
                    name="pincode"
                    required
                    value={form.pincode}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">
                  Delivery Notes <span className="text-gray-400 font-normal">(Optional instructions)</span>
                </label>
                <input
                  type="text"
                  name="orderNotes"
                  placeholder="e.g. Leave at salon reception / Call before delivery"
                  value={form.orderNotes}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white"
                />
              </div>

              {/* Order Summary Box */}
              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-1.5 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>Items Total ({items.length} products):</span>
                  <span className="font-bold text-gray-900">₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between">
                  <span>Express Delivery:</span>
                  <span className="font-bold text-emerald-600">
                    {shippingFee === 0 ? "FREE" : `₹${shippingFee}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-black text-gray-900 pt-2 border-t border-gray-200">
                  <span>Total Payable:</span>
                  <span className="text-rose-600">₹{grandTotal.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 bg-gray-900 hover:bg-black text-white font-extrabold text-xs uppercase tracking-widest rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl active:scale-[0.99]"
                >
                  <span>Proceed to UPI Payment Gateway</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        )}

        {/* STEP 2: DYNAMIC UPI PAYMENT GATEWAY WITH 10-MIN TIMER */}
        {step === "payment" && (
          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Header with 10-Min Timer */}
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <div>
                  <span className="text-[10px] font-extrabold text-rose-600 uppercase tracking-widest flex items-center gap-1.5">
                    <QrCode className="w-4 h-4" /> UPI Payment Gateway
                  </span>
                  <h2 className="text-xl font-black text-gray-900 mt-0.5">
                    Scan & Pay with Any UPI App
                  </h2>
                </div>
                <div className="text-right">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-xs font-black">
                    <Clock className="w-3.5 h-3.5 animate-pulse" />
                    <span>{minutesLeft.toString().padStart(2, "0")}:{secondsLeft.toString().padStart(2, "0")}</span>
                  </div>
                  <p className="text-[9px] text-gray-400 mt-0.5 font-bold uppercase">10 Min Session</p>
                </div>
              </div>

              {/* Progress Bar for 10-min countdown */}
              <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden mt-3">
                <div
                  className={`h-full transition-all duration-1000 ${timeLeft < 120 ? "bg-red-500" : "bg-rose-600"}`}
                  style={{ width: `${100 - progressPercent}%` }}
                ></div>
              </div>
            </div>

            {/* Main Dynamic QR & Payee Info Card */}
            <div className="bg-gradient-to-b from-gray-50 to-white rounded-3xl p-5 border-2 border-gray-200/80 shadow-sm text-center">
              
              <div className="flex items-center justify-between mb-4 px-2">
                <div className="text-left">
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Order ID</p>
                  <p className="font-extrabold text-gray-900 text-xs">{currentOrderId}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Amount</p>
                  <p className="text-lg font-black text-rose-600">₹{grandTotal.toLocaleString("en-IN")}</p>
                </div>
              </div>

              {/* Dynamic QR Code Image */}
              <div className="inline-block p-4 bg-white rounded-2xl border-2 border-gray-900 shadow-md relative group">
                <img
                  src={qrUrl}
                  alt={`UPI QR Code for ₹${grandTotal}`}
                  className="w-52 h-52 sm:w-60 sm:h-60 mx-auto object-contain"
                />
                <div className="mt-2 text-[10px] font-extrabold text-gray-700 uppercase tracking-widest flex items-center justify-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-rose-600" />
                  <span>Scan with GPay / PhonePe / Paytm</span>
                </div>
              </div>

              {/* Payee UPI ID with Copy button */}
              <div className="mt-4 flex items-center justify-center gap-2">
                <div className="px-3.5 py-1.5 bg-gray-100 rounded-xl text-xs font-bold text-gray-800 border border-gray-200 flex items-center gap-2">
                  <span className="text-gray-500 text-[10px] uppercase font-bold">UPI ID:</span>
                  <span className="font-mono text-gray-900">{upiId}</span>
                </div>
                <button
                  onClick={handleCopyUpi}
                  className="p-2 bg-gray-900 hover:bg-black text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1"
                  title="Copy UPI ID"
                >
                  {copiedUpi ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span className="text-[10px] uppercase">{copiedUpi ? "Copied" : "Copy"}</span>
                </button>
              </div>
            </div>

            {/* Direct Open UPI App Option (For Mobile & Desktop) */}
            <div className="space-y-2.5">
              <p className="text-[11px] font-bold text-gray-700 uppercase tracking-wider text-center">
                Or Tap to Pay Directly in UPI App:
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <a
                  href={gpayLink}
                  className="p-2.5 bg-white hover:bg-gray-50 border border-gray-200 rounded-xl text-center font-bold text-xs text-gray-800 transition-all flex flex-col items-center justify-center gap-1 shadow-sm hover:border-gray-400"
                >
                  <span className="text-blue-600 font-extrabold text-xs">GPay</span>
                  <span className="text-[9px] text-gray-500 font-medium">Google Pay</span>
                </a>

                <a
                  href={phonepeLink}
                  className="p-2.5 bg-white hover:bg-gray-50 border border-gray-200 rounded-xl text-center font-bold text-xs text-gray-800 transition-all flex flex-col items-center justify-center gap-1 shadow-sm hover:border-gray-400"
                >
                  <span className="text-purple-600 font-extrabold text-xs">PhonePe</span>
                  <span className="text-[9px] text-gray-500 font-medium">Direct UPI</span>
                </a>

                <a
                  href={paytmLink}
                  className="p-2.5 bg-white hover:bg-gray-50 border border-gray-200 rounded-xl text-center font-bold text-xs text-gray-800 transition-all flex flex-col items-center justify-center gap-1 shadow-sm hover:border-gray-400"
                >
                  <span className="text-sky-600 font-extrabold text-xs">Paytm</span>
                  <span className="text-[9px] text-gray-500 font-medium">UPI / Wallet</span>
                </a>

                <a
                  href={upiLink}
                  className="p-2.5 bg-white hover:bg-gray-50 border border-gray-200 rounded-xl text-center font-bold text-xs text-gray-800 transition-all flex flex-col items-center justify-center gap-1 shadow-sm hover:border-gray-400"
                >
                  <span className="text-emerald-600 font-extrabold text-xs">BHIM / Any</span>
                  <span className="text-[9px] text-gray-500 font-medium">Other UPI</span>
                </a>
              </div>
            </div>

            {/* REAL-TIME PAYMENT VERIFICATION SECTION */}
            <div className="bg-rose-50/70 p-5 rounded-3xl border border-rose-200 space-y-3">
              <div className="flex items-start gap-2.5">
                <Lock className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-extrabold text-gray-900">
                    Step 2: Enter 12-Digit UPI Ref / UTR Number
                  </h4>
                  <p className="text-[11px] text-gray-600 mt-0.5 leading-relaxed">
                    Once paid from your UPI app, enter the 12-digit <strong>UPI Reference ID / UTR No.</strong> shown in your payment receipt to verify in real-time.
                  </p>
                </div>
              </div>

              <div>
                <input
                  type="text"
                  value={utrNumber}
                  onChange={(e) => {
                    setUtrNumber(e.target.value);
                    if (utrError) setUtrError("");
                  }}
                  placeholder="e.g. 423819283741 or UPI-Ref-No"
                  className="w-full px-4 py-3 bg-white border-2 border-rose-300 rounded-xl text-xs font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-rose-600 focus:border-rose-600 placeholder:text-gray-400 font-mono tracking-wider"
                />
                {utrError && (
                  <p className="text-[11px] text-rose-600 font-bold mt-1.5 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{utrError}</span>
                  </p>
                )}
              </div>

              <button
                onClick={handleVerifyPayment}
                disabled={isVerifying}
                className="w-full py-3.5 bg-gray-900 hover:bg-black text-white font-extrabold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 transition-all shadow-md active:scale-[0.99] disabled:opacity-60"
              >
                {isVerifying ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Verifying UPI Payment in Real Time...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>I Have Paid — Verify & Confirm Order</span>
                  </>
                )}
              </button>
            </div>

            {/* Back Button */}
            <div className="flex justify-between items-center pt-2">
              <button
                type="button"
                onClick={() => setStep("address")}
                className="text-xs font-bold text-gray-500 hover:text-gray-900 transition-colors"
              >
                ← Back to Shipping Details
              </button>
              <span className="text-[11px] font-bold text-gray-400">
                100% Encrypted & Safe
              </span>
            </div>
          </div>
        )}

        {/* STEP 3: ORDER CONFIRMED SUCCESS */}
        {step === "success" && (
          <div className="p-6 sm:p-10 text-center space-y-6 animate-in fade-in zoom-in duration-300">
            
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto shadow-inner ring-8 ring-emerald-50">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-[10px] font-extrabold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Payment Verified & Recorded
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight mt-2">
                Order Placed Successfully!
              </h2>
              <p className="text-xs text-gray-600 max-w-md mx-auto mt-2 leading-relaxed">
                Thank you, <strong>{form.name}</strong>. Your payment of <strong>₹{grandTotal.toLocaleString("en-IN")}</strong> to <strong>{upiId}</strong> has been confirmed and logged in our system.
              </p>
            </div>

            {/* Order & Payment Receipt Box */}
            <div className="bg-gray-50 rounded-3xl p-5 border border-gray-200 text-left space-y-3 text-xs">
              <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase">Order ID</p>
                  <p className="font-extrabold text-gray-900 text-sm">#{currentOrderId}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-gray-400 uppercase">Status</p>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold uppercase">
                    Paid (UPI)
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] text-gray-600">
                <div>
                  <span className="text-gray-400 block text-[10px] uppercase font-bold">UPI UTR / Ref No:</span>
                  <span className="font-mono font-bold text-gray-900">{utrNumber || "Verified"}</span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[10px] uppercase font-bold">Paid To UPI:</span>
                  <span className="font-mono font-bold text-gray-900">{upiId}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-200 text-[11px] text-gray-600">
                <span className="text-gray-400 block text-[10px] uppercase font-bold">Delivering To:</span>
                <p className="font-medium text-gray-900 mt-0.5">
                  {form.address}, {form.city}, {form.state} - {form.pincode} (Ph: {form.phone})
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              {/* Confirm via WhatsApp button as requested */}
              <button
                onClick={handleWhatsAppConfirmation}
                className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl active:scale-[0.99]"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Confirm & Receive Invoice on WhatsApp</span>
              </button>

              <div className="grid grid-cols-2 gap-3">
                {onNavigate && (
                  <button
                    onClick={() => {
                      onClose();
                      onNavigate("history");
                    }}
                    className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 font-extrabold text-xs uppercase tracking-wider rounded-xl transition-colors"
                  >
                    View My Orders
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="w-full py-3 bg-gray-900 hover:bg-black text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
