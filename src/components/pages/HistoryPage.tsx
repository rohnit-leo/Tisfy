import React, { useEffect, useState } from "react";
import { subscribeOrders, subscribeUserOrders } from "../../services/firestoreService";
import { Order, SiteSettings } from "../../types";
import {
  Package,
  Clock,
  CheckCircle2,
  AlertCircle,
  ShoppingBag,
  ExternalLink,
  MessageSquare,
  Search,
  Truck,
  CreditCard,
  User,
  MapPin,
  Sparkles,
  ArrowRight
} from "lucide-react";

interface HistoryPageProps {
  user: any;
  siteSettings?: SiteSettings;
  onOpenLogin?: () => void;
  onNavigate?: (view: any) => void;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({
  user,
  siteSettings,
  onOpenLogin,
  onNavigate,
}) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchPhoneOrId, setSearchPhoneOrId] = useState("");
  const [allOrders, setAllOrders] = useState<Order[]>([]);

  const whatsappNumber = (siteSettings?.whatsappNumber || "+91 6363250118").replace(/[^0-9]/g, "");

  useEffect(() => {
    if (user?.uid) {
      const unsubscribe = subscribeUserOrders(user.uid, (userOrders) => {
        setOrders(userOrders);
        setLoading(false);
      });
      return () => unsubscribe();
    } else {
      // Also subscribe to recent orders to allow search by phone / ID for guest checkout
      const unsubscribe = subscribeOrders((fetchedOrders) => {
        setAllOrders(fetchedOrders);
        setLoading(false);
      });
      return () => unsubscribe();
    }
  }, [user]);

  // If user is not logged in or searching by phone/orderId
  const displayedOrders = user?.uid
    ? orders
    : searchPhoneOrId.trim()
    ? allOrders.filter((o) => {
        const query = searchPhoneOrId.trim().toLowerCase();
        return (
          o.id.toLowerCase().includes(query) ||
          o.customerDetails.phone.includes(query) ||
          o.customerDetails.name.toLowerCase().includes(query)
        );
      })
    : [];

  const handleWhatsAppOrderInquiry = (order: Order) => {
    const message = `Hello TISFY SHOP, I would like to inquire about my Order #${order.id}.\nCustomer: ${order.customerDetails.name} (${order.customerDetails.phone})\nTotal: ₹${order.totalAmount}\nStatus: ${order.status.toUpperCase()}`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-gray-50/70 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Page Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-200/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <span className="text-[10px] font-extrabold text-rose-600 uppercase tracking-widest bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
              Customer Portal
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight mt-2 flex items-center gap-2.5">
              <Package className="w-7 h-7 text-rose-600" />
              Order History & Tracking
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Track live shipment statuses, view paid UPI receipts, and manage your beauty supplies.
            </p>
          </div>

          {user ? (
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-200">
              <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center font-bold text-sm">
                {user.displayName ? user.displayName[0].toUpperCase() : "U"}
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-gray-900">{user.displayName || "Customer"}</p>
                <p className="text-[10px] text-gray-500">{user.email || "Verified Account"}</p>
              </div>
            </div>
          ) : (
            onOpenLogin && (
              <button
                onClick={onOpenLogin}
                className="px-5 py-2.5 bg-gray-900 hover:bg-black text-white text-xs font-bold rounded-xl transition-all shadow-sm flex items-center gap-2"
              >
                <User className="w-4 h-4" />
                <span>Sign In to Your Account</span>
              </button>
            )
          )}
        </div>

        {/* Guest Search Bar (When not logged in or to find order by ID/Phone) */}
        {!user && (
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200 space-y-4">
            <h3 className="text-sm font-extrabold text-gray-900 flex items-center gap-2">
              <Search className="w-4 h-4 text-rose-600" />
              Look Up Order by Mobile Number or Order ID
            </h3>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Enter your phone number (e.g. 6363250118) or Order ID (e.g. TISFY-123456)"
                value={searchPhoneOrId}
                onChange={(e) => setSearchPhoneOrId(e.target.value)}
                className="flex-1 px-4 py-3 bg-gray-50 border border-gray-300 rounded-2xl text-xs font-medium focus:ring-2 focus:ring-rose-500 outline-none"
              />
            </div>
            <p className="text-[11px] text-gray-400">
              If you placed an order without signing in, enter the phone number you used during checkout above.
            </p>
          </div>
        )}

        {/* Order List */}
        {loading ? (
          <div className="bg-white rounded-3xl p-16 text-center shadow-sm border border-gray-100">
            <div className="w-8 h-8 border-3 border-rose-600 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
            <p className="text-xs font-bold text-gray-500">Loading your real-time orders...</p>
          </div>
        ) : displayedOrders.length === 0 ? (
          <div className="bg-white rounded-3xl p-16 text-center shadow-sm border border-gray-200/80 space-y-4">
            <div className="w-16 h-16 bg-gray-50 text-gray-400 rounded-3xl flex items-center justify-center mx-auto ring-8 ring-gray-50">
              <ShoppingBag className="w-8 h-8 text-gray-300" />
            </div>
            <h3 className="text-lg font-black text-gray-900">No Orders Found</h3>
            <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
              {user
                ? "You haven't placed any orders yet. Explore our salon-grade collection and make your first purchase!"
                : "Enter your phone number above or sign in to view your orders."}
            </p>
            {onNavigate && (
              <button
                onClick={() => onNavigate("shop")}
                className="px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl transition-all shadow-md inline-flex items-center gap-2"
              >
                <span>Browse Products</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-5">
            {displayedOrders.map((order) => {
              const statusColor =
                order.status === "delivered"
                  ? "bg-emerald-100 text-emerald-800 border-emerald-200"
                  : order.status === "shipped"
                  ? "bg-indigo-100 text-indigo-800 border-indigo-200"
                  : order.status === "paid"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                  : order.status === "cancelled"
                  ? "bg-rose-100 text-rose-800 border-rose-200"
                  : "bg-amber-100 text-amber-800 border-amber-200";

              return (
                <div
                  key={order.id}
                  className="bg-white rounded-3xl p-6 sm:p-7 shadow-sm border border-gray-200/90 transition-all hover:shadow-md space-y-6"
                >
                  {/* Order Header Row */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-5 border-b border-gray-100">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-sm text-gray-900">
                          Order #{order.id}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${statusColor}`}
                        >
                          {order.status === "delivered" ? (
                            <CheckCircle2 className="w-3 h-3" />
                          ) : order.status === "cancelled" ? (
                            <AlertCircle className="w-3 h-3" />
                          ) : (
                            <Clock className="w-3 h-3" />
                          )}
                          <span>{order.status.replace("_", " ")}</span>
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        Placed on{" "}
                        {new Date(order.createdAt).toLocaleDateString("en-IN", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>

                    <div className="text-right flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto">
                      <span className="text-xs text-gray-400 font-bold uppercase">Total Amount</span>
                      <span className="text-lg font-black text-gray-900">
                        ₹{order.totalAmount.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  {/* Purchased Items List */}
                  <div className="space-y-3.5">
                    {order.items.map((item, idx) => {
                      const itemPrice = item.selectedVariant
                        ? item.selectedVariant.price
                        : item.product.price;
                      return (
                        <div
                          key={`${item.product.id}-${idx}`}
                          className="flex items-center gap-4 p-3 bg-gray-50 rounded-2xl border border-gray-100"
                        >
                          <img
                            src={item.product.image || (item.product.galleryImages && item.product.galleryImages[0])}
                            alt={item.product.name}
                            className="w-14 h-14 rounded-xl object-cover bg-white border border-gray-200 shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <span className="text-[9px] uppercase font-extrabold text-gray-400 tracking-wider">
                              {item.product.brand}
                            </span>
                            <h4 className="font-bold text-gray-900 text-xs truncate">
                              {item.product.name}
                            </h4>
                            <div className="flex items-center gap-2 text-[11px] text-gray-500 mt-0.5">
                              {item.selectedVariant && (
                                <span className="bg-white px-2 py-0.5 rounded border border-gray-200 font-semibold text-[10px]">
                                  {item.selectedVariant.name}
                                </span>
                              )}
                              <span>Qty: {item.quantity}</span>
                              <span>•</span>
                              <span>₹{itemPrice.toLocaleString("en-IN")} each</span>
                            </div>
                          </div>
                          <div className="text-right font-black text-xs text-gray-900">
                            ₹{(itemPrice * item.quantity).toLocaleString("en-IN")}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Payment & Shipping Details Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-gray-100 text-xs">
                    {/* Payment Info */}
                    <div className="p-3.5 bg-gray-50/80 rounded-2xl border border-gray-200/80 space-y-1.5">
                      <div className="flex items-center gap-1.5 font-bold text-gray-900 text-[11px] uppercase tracking-wider">
                        <CreditCard className="w-3.5 h-3.5 text-rose-600" />
                        <span>Payment Details</span>
                      </div>
                      <div className="text-[11px] text-gray-600 space-y-0.5">
                        <p>
                          Method: <strong className="text-gray-900 uppercase">{order.paymentMethod}</strong> (6363250118@ybl)
                        </p>
                        {order.utrNumber && (
                          <p>
                            UPI UTR / Ref No: <strong className="font-mono text-gray-900">{order.utrNumber}</strong>
                          </p>
                        )}
                        <p>
                          Payment Status: <strong className="text-emerald-700 font-bold">{order.status === "pending_payment" ? "Pending Verification" : "Verified Paid"}</strong>
                        </p>
                      </div>
                    </div>

                    {/* Delivery Address */}
                    <div className="p-3.5 bg-gray-50/80 rounded-2xl border border-gray-200/80 space-y-1.5">
                      <div className="flex items-center gap-1.5 font-bold text-gray-900 text-[11px] uppercase tracking-wider">
                        <MapPin className="w-3.5 h-3.5 text-rose-600" />
                        <span>Delivery Address</span>
                      </div>
                      <div className="text-[11px] text-gray-600 space-y-0.5">
                        <p className="font-bold text-gray-900">{order.customerDetails.name} ({order.customerDetails.phone})</p>
                        <p className="line-clamp-2">
                          {order.customerDetails.address}, {order.customerDetails.city}, {order.customerDetails.state} - {order.customerDetails.pincode}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Order Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                      onClick={() => handleWhatsAppOrderInquiry(order)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-bold transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 text-emerald-600" />
                      <span>WhatsApp Order Support & Tracking</span>
                    </button>

                    <span className="text-[11px] text-gray-400 font-medium">
                      Express Shipping via BlueDart / Delhivery
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};
