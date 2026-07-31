import React, { useState } from "react";
import {
  ShoppingBag,
  Heart,
  Search,
  Sparkles,
  Scissors,
  CheckCircle2,
  Menu,
  X,
  Phone,
  HelpCircle,
  BarChart2,
  ShieldCheck,
  FileText
} from "lucide-react";
import { PageView, ProductCategory } from "../types";

interface HeaderProps {
  activeView: PageView;
  setActiveView: (view: PageView) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenSearch: () => void;
  onOpenComparison: () => void;
  selectedCategory: ProductCategory;
  setSelectedCategory: (cat: ProductCategory) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  setActiveView,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenSearch,
  onOpenComparison,
  setSelectedCategory,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const categoriesNav = [
    { id: "haircare", label: "Professional Haircare" },
    { id: "beauty-electronics", label: "Appliances & Electronics" },
    { id: "skincare", label: "Dermaceutical Skincare" },
    { id: "makeup", label: "Luxury Makeup" },
    { id: "press-on-nails", label: "Press-On Nails" },
    { id: "salon-essentials", label: "Salon Essentials" },
  ];

  const handleCategoryClick = (catId: string) => {
    setSelectedCategory(catId as ProductCategory);
    setActiveView("shop");
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FDFCFB]/95 backdrop-blur-md border-b border-black/5 transition-all">
      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#141414] hover:opacity-70 transition-opacity"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Logo Image & Brand Name */}
          <div
            onClick={() => setActiveView("home")}
            className="cursor-pointer flex items-center space-x-3 group"
          >
            <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl bg-white border border-black/5 p-1 shadow-xs group-hover:scale-105 transition-transform">
              <img
                src="https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/IMG_3161.PNG"
                alt="Tisfy Shop Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-2xl sm:text-3xl font-serif font-black tracking-tight uppercase italic text-[#141414] group-hover:text-[#C5A059] transition-colors">
                Tisfy
              </span>
              <span className="text-[10px] tracking-[0.25em] font-bold text-[#141414]/60 uppercase font-sans">
                Shop
              </span>
            </div>
            <span className="ml-2 hidden sm:inline-block bg-[#C5A059]/15 text-[#8F6F2C] text-[9px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full border border-[#C5A059]/30">
              Exclusive Salon Care
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8 text-[11px] font-medium tracking-[0.15em] uppercase">
            <button
              onClick={() => setActiveView("home")}
              className={`transition-all pb-1 ${
                activeView === "home"
                  ? "border-b-2 border-[#141414] font-bold text-[#141414]"
                  : "text-[#141414]/70 hover:text-[#141414]"
              }`}
            >
              Home
            </button>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setActiveView("shop");
              }}
              className={`transition-all pb-1 ${
                activeView === "shop"
                  ? "border-b-2 border-[#141414] font-bold text-[#141414]"
                  : "text-[#141414]/70 hover:text-[#141414]"
              }`}
            >
              Collections
            </button>
            <button
              onClick={() => setActiveView("ai-routine")}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F2ED] border border-[#C5A059]/40 text-[#141414] hover:border-[#C5A059] transition-all ${
                activeView === "ai-routine" ? "ring-1 ring-[#C5A059]" : ""
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Routine Finder</span>
            </button>
            <button
              onClick={() => setActiveView("quiz")}
              className={`transition-all pb-1 ${
                activeView === "quiz"
                  ? "border-b-2 border-[#141414] font-bold text-[#141414]"
                  : "text-[#141414]/70 hover:text-[#141414]"
              }`}
            >
              Diagnosis
            </button>
            <button
              onClick={() => setActiveView("salon-pro")}
              className={`transition-all pb-1 ${
                activeView === "salon-pro"
                  ? "border-b-2 border-[#141414] font-bold text-[#141414]"
                  : "text-[#141414]/70 hover:text-[#141414]"
              }`}
            >
              Pro Hub
            </button>
            <button
              onClick={() => setActiveView("authenticity")}
              className={`transition-all pb-1 ${
                activeView === "authenticity"
                  ? "border-b-2 border-[#141414] font-bold text-[#141414]"
                  : "text-[#141414]/70 hover:text-[#141414]"
              }`}
            >
              Authenticity
            </button>
          </nav>

          {/* Header Action Icons */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Search Trigger */}
            <button
              onClick={onOpenSearch}
              className="p-2.5 text-[#141414] hover:text-[#C5A059] hover:bg-[#F5F2ED] rounded-full transition-all"
              title="Search products, brands, concerns"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Product Comparison Trigger */}
            <button
              onClick={onOpenComparison}
              className="hidden sm:flex p-2.5 text-[#141414] hover:text-[#C5A059] hover:bg-[#F5F2ED] rounded-full transition-all relative"
              title="Compare Products"
            >
              <BarChart2 className="w-5 h-5" />
            </button>

            {/* Wishlist Trigger */}
            <button
              onClick={onOpenWishlist}
              className="p-2.5 text-[#141414] hover:text-[#C5A059] hover:bg-[#F5F2ED] rounded-full transition-all relative"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 bg-[#C5A059] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Trigger */}
            <button
              onClick={onOpenCart}
              className="flex items-center gap-2 px-4 py-2 bg-[#C5A059] hover:bg-[#B38F48] text-[#141414] font-bold rounded-full text-xs tracking-wider uppercase transition-all shadow-sm"
            >
              <ShoppingBag className="w-4 h-4 text-[#141414]" />
              <span>Bag</span>
              {cartCount > 0 && (
                <span className="bg-[#141414] text-white font-extrabold text-[10px] px-1.5 py-0.2 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Secondary Category Navigation Strip (Desktop) */}
        <div className="hidden lg:flex items-center justify-center space-x-8 py-2.5 border-t border-black/5 text-[11px] text-[#141414]/70 font-medium uppercase tracking-wider">
          {categoriesNav.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              className="hover:text-[#C5A059] transition-colors py-1 hover:underline underline-offset-4"
            >
              {cat.label}
            </button>
          ))}
          <button
            onClick={() => setActiveView("ingredients")}
            className="text-[#141414]/70 hover:text-[#C5A059] transition-colors flex items-center gap-1"
          >
            <Sparkles className="w-3 h-3 text-[#C5A059]" /> Ingredients
          </button>
          <button
            onClick={() => setActiveView("journal")}
            className="text-[#141414]/70 hover:text-[#C5A059] transition-colors flex items-center gap-1"
          >
            <FileText className="w-3 h-3 text-[#C5A059]" /> Journal
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-28 bg-stone-900/60 backdrop-blur-sm z-50 flex justify-start">
          <div className="w-4/5 max-w-sm bg-white h-full p-6 overflow-y-auto shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center pb-4 mb-4 border-b border-stone-200">
                <span className="font-serif font-bold text-lg text-stone-900">
                  Navigation Menu
                </span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 text-stone-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 font-sans text-sm">
                <button
                  onClick={() => {
                    setActiveView("home");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left font-medium py-2 text-stone-800 hover:text-amber-800"
                >
                  Home
                </button>
                <button
                  onClick={() => {
                    setSelectedCategory("all");
                    setActiveView("shop");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left font-medium py-2 text-stone-800 hover:text-amber-800"
                >
                  Shop All Marketplace
                </button>
                <button
                  onClick={() => {
                    setActiveView("ai-routine");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left font-medium py-2 text-amber-800 flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-600" /> AI Routine Builder
                </button>
                <button
                  onClick={() => {
                    setActiveView("quiz");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left font-medium py-2 text-stone-800 hover:text-amber-800"
                >
                  Hair & Skin Diagnosis
                </button>
                <button
                  onClick={() => {
                    setActiveView("salon-pro");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left font-medium py-2 text-stone-800 hover:text-amber-800"
                >
                  Salon Professional Portal
                </button>
                <button
                  onClick={() => {
                    setActiveView("authenticity");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left font-medium py-2 text-stone-800 hover:text-amber-800"
                >
                  Authenticity Verification
                </button>
                <button
                  onClick={() => {
                    setActiveView("ingredients");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left font-medium py-2 text-stone-800 hover:text-amber-800"
                >
                  Ingredients Explorer
                </button>
                <button
                  onClick={() => {
                    setActiveView("encyclopedia");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left font-medium py-2 text-stone-800 hover:text-amber-800"
                >
                  Beauty Encyclopedia
                </button>
                <button
                  onClick={() => {
                    setActiveView("journal");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left font-medium py-2 text-stone-800 hover:text-amber-800"
                >
                  Beauty Journal & Trends
                </button>
                <button
                  onClick={() => {
                    setActiveView("forms");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left font-medium py-2 text-stone-800 hover:text-amber-800"
                >
                  Forms & Enquiries
                </button>
                <button
                  onClick={() => {
                    setActiveView("contact");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left font-medium py-2 text-stone-800 hover:text-amber-800"
                >
                  Contact Us
                </button>
              </div>

              <div className="mt-6 pt-6 border-t border-stone-200">
                <span className="text-xs uppercase font-semibold text-stone-400 block mb-3">
                  Categories
                </span>
                <div className="space-y-2 text-sm text-stone-600">
                  {categoriesNav.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleCategoryClick(cat.id)}
                      className="block text-left w-full hover:text-amber-800"
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-stone-200 text-xs text-stone-500">
              <p className="font-semibold text-stone-800">TISFY SHOP Bengaluru</p>
              <p>Old Tharagupet, Bengaluru – 560053</p>
              <p className="mt-1">WhatsApp: 6363250118</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
