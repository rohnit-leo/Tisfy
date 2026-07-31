import React, { useState } from "react";
import {
  Sparkles,
  ShoppingBag,
  Search,
  MessageSquare,
  Scissors,
  ChevronUp,
  X,
  HelpCircle
} from "lucide-react";
import { PageView } from "../types";

interface SmartFloatingMenuProps {
  setActiveView: (view: PageView) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
}

export const SmartFloatingMenu: React.FC<SmartFloatingMenuProps> = ({
  setActiveView,
  cartCount,
  onOpenCart,
  onOpenSearch,
}) => {
  const [expanded, setExpanded] = useState(false);

  const handleAction = (view?: PageView, action?: () => void) => {
    if (action) action();
    if (view) {
      setActiveView(view);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setExpanded(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Expanded Quick Actions Panel */}
      {expanded && (
        <div className="mb-3 bg-white/95 backdrop-blur-md border border-stone-200 shadow-2xl rounded-2xl p-3 w-64 space-y-2 animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className="flex justify-between items-center px-2 pb-2 border-b border-stone-100">
            <span className="text-xs font-serif font-bold text-stone-900 tracking-wide">
              TISFY Smart Navigator
            </span>
            <button
              onClick={() => setExpanded(false)}
              className="p-1 text-stone-400 hover:text-stone-700"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => handleAction("ai-routine")}
            className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-amber-50 text-stone-800 hover:text-amber-900 text-xs font-medium transition-colors text-left"
          >
            <div className="p-2 bg-amber-100 text-amber-800 rounded-lg shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="font-semibold text-stone-900">AI Routine Builder</p>
              <p className="text-[10px] text-stone-500">Personalized salon regimen</p>
            </div>
          </button>

          <button
            onClick={() => handleAction("quiz")}
            className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-stone-50 text-stone-800 hover:text-stone-900 text-xs font-medium transition-colors text-left"
          >
            <div className="p-2 bg-stone-100 text-stone-700 rounded-lg shrink-0">
              <HelpCircle className="w-4 h-4" />
            </div>
            <div>
              <p className="font-semibold text-stone-900">Hair & Skin Quiz</p>
              <p className="text-[10px] text-stone-500">4-step instant diagnosis</p>
            </div>
          </button>

          <button
            onClick={() => handleAction("salon-pro")}
            className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-stone-50 text-stone-800 hover:text-stone-900 text-xs font-medium transition-colors text-left"
          >
            <div className="p-2 bg-stone-100 text-stone-700 rounded-lg shrink-0">
              <Scissors className="w-4 h-4" />
            </div>
            <div>
              <p className="font-semibold text-stone-900">Salon Pro Wholesale</p>
              <p className="text-[10px] text-stone-500">Bulk rates & GST invoices</p>
            </div>
          </button>

          <a
            href="https://wa.me/916363250118?text=Hello%20TISFY%20SHOP%2C%20I%20need%20product%20recommendation"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center gap-3 p-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-medium transition-colors text-left"
          >
            <div className="p-2 bg-emerald-600 text-white rounded-lg shrink-0">
              <MessageSquare className="w-4 h-4" />
            </div>
            <div>
              <p className="font-semibold text-emerald-950">WhatsApp Concierge</p>
              <p className="text-[10px] text-emerald-700">Chat live on 6363250118</p>
            </div>
          </a>
        </div>
      )}

      {/* Floating Pill Bar */}
      <div className="flex items-center gap-2 bg-[#141414] text-white p-2.5 rounded-full shadow-2xl backdrop-blur-md border border-white/20">
        <button
          onClick={onOpenSearch}
          className="p-2.5 hover:bg-white/10 text-stone-300 hover:text-white rounded-full transition-colors"
          title="Search"
        >
          <Search className="w-4 h-4 text-stone-200" />
        </button>

        <button
          onClick={() => {
            setActiveView("ai-routine");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#C5A059] text-[#141414] font-bold text-xs rounded-full shadow hover:bg-[#B38F48] transition-all uppercase tracking-wider text-[10px]"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Routine Finder</span>
        </button>

        <button
          onClick={onOpenCart}
          className="p-2.5 hover:bg-white/10 text-stone-300 hover:text-white rounded-full transition-colors relative"
          title="Cart"
        >
          <ShoppingBag className="w-4 h-4 text-[#C5A059]" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#C5A059] text-[#141414] font-extrabold text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>

        <button
          onClick={() => setExpanded(!expanded)}
          className={`p-2.5 rounded-full transition-all ${
            expanded ? "bg-[#C5A059] text-[#141414]" : "bg-white/10 text-stone-300 hover:text-white"
          }`}
          title="Quick Actions"
        >
          <ChevronUp className={`w-4 h-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
        </button>
      </div>
    </div>
  );
};
