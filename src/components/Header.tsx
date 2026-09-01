import React, { useState } from "react";
import {
  ShoppingBag,
  Search,
  Menu,
  X,
  Truck,
  User,
  ChevronDown,
  LogOut
} from "lucide-react";
import { PageView, ProductCategory, SiteSettings } from "../types";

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
  user?: any;
  siteSettings?: SiteSettings;
  onLoginClick?: () => void;
  onLogoutClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  setActiveView,
  cartCount,
  onOpenCart,
  onOpenSearch,
  setSelectedCategory,
  user,
  siteSettings,
  onLoginClick,
  onLogoutClick,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const categoriesNav = [
    { id: "haircare", label: "Haircare" },
    { id: "beauty-electronics", label: "Appliances" },
    { id: "skincare", label: "Skincare" },
    { id: "makeup", label: "Makeup" },
    { id: "press-on-nails", label: "Nails" },
    { id: "salon-essentials", label: "Essentials" },
  ];

  const handleCategoryClick = (catId: string) => {
    setSelectedCategory(catId as ProductCategory);
    setActiveView("shop");
    setMobileMenuOpen(false);
  };

  const logoUrl = siteSettings?.logoUrl || "https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/IMG_3161.PNG";
  const announcement = siteSettings?.announcementText || "Free Shipping Above ₹999";

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-gray-900 text-white text-[10px] font-bold py-2 text-center tracking-widest uppercase">
        <div className="animate-marquee inline-block">
           <span className="mx-4 flex items-center inline-flex gap-2"><Truck className="w-3 h-3" /> {announcement}</span>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white border-b border-gray-200 transition-all">
        {/* Main Navigation Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 sm:h-24">
            
            {/* Left: Mobile Menu & Desktop Nav */}
            <div className="flex items-center flex-1">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 -ml-2 text-gray-900 hover:opacity-70 transition-opacity"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              
              <nav className="hidden lg:flex items-center space-x-6 text-[10px] font-bold tracking-widest uppercase">
                <button
                  onClick={() => setActiveView("home")}
                  className={`transition-colors hover:text-black ${activeView === "home" ? "text-black" : "text-gray-500"}`}
                >
                  Home
                </button>
                <div className="relative group">
                  <button
                    onClick={() => {
                      setSelectedCategory("all");
                      setActiveView("shop");
                    }}
                    onMouseEnter={() => setIsCategoryOpen(true)}
                    onMouseLeave={() => setIsCategoryOpen(false)}
                    className={`flex items-center gap-1 transition-colors hover:text-black ${activeView === "shop" ? "text-black" : "text-gray-500"}`}
                  >
                    Shop <ChevronDown className="w-3 h-3" />
                  </button>
                  
                  {isCategoryOpen && (
                    <div 
                      onMouseEnter={() => setIsCategoryOpen(true)}
                      onMouseLeave={() => setIsCategoryOpen(false)}
                      className="absolute top-full left-0 pt-4 w-48 z-50"
                    >
                      <div className="bg-white border border-gray-100 shadow-xl rounded-xl py-2 flex flex-col">
                        {categoriesNav.map(cat => (
                          <button
                            key={cat.id}
                            onClick={() => {
                              setSelectedCategory(cat.id as any);
                              setActiveView("shop");
                              setIsCategoryOpen(false);
                            }}
                            className="px-4 py-2.5 text-left hover:bg-gray-50 text-gray-700 hover:text-black transition-colors"
                          >
                            {cat.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => setActiveView("brands")}
                  className={`transition-colors hover:text-black ${activeView === "brands" ? "text-black" : "text-gray-500"}`}
                >
                  Brands
                </button>
                <button
                  onClick={() => setActiveView("about")}
                  className={`transition-colors hover:text-black ${activeView === "about" ? "text-black" : "text-gray-500"}`}
                >
                  About
                </button>
                <button
                  onClick={() => setActiveView("contact")}
                  className={`transition-colors hover:text-black ${activeView === "contact" ? "text-black" : "text-gray-500"}`}
                >
                  Contact
                </button>
              </nav>
            </div>

            {/* Center: Logo */}
            <div
              onClick={() => setActiveView("home")}
              className="cursor-pointer flex items-center justify-center flex-1 shrink-0"
            >
              <div className="h-14 sm:h-20 w-auto">
                <img
                  src={logoUrl}
                  alt={siteSettings?.siteTitle || "Tisfy Shop Logo"}
                  className="h-full w-auto object-contain max-h-16 sm:max-h-20"
                />
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center justify-end flex-1 space-x-2 sm:space-x-4">
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center gap-2 p-1 text-gray-900 hover:text-gray-500 transition-colors"
                  >
                    {user.photoURL ? (
                      <img src={user.photoURL} alt="User" className="w-5 h-5 sm:w-6 sm:h-6 rounded-full object-cover" />
                    ) : (
                      <User className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2} />
                    )}
                  </button>

                  {isUserMenuOpen && (
                    <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-100 shadow-xl rounded-xl py-2 z-50">
                      <div className="px-4 py-2 border-b border-gray-50 mb-2">
                        <p className="text-xs font-bold text-gray-900 truncate">{user.displayName || "Customer"}</p>
                        <p className="text-[10px] text-gray-500 truncate">{user.email}</p>
                      </div>
                      <button
                        onClick={() => {
                          setActiveView("history");
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                      >
                        Order History
                      </button>
                      <button
                        onClick={() => {
                          onLogoutClick?.();
                          setIsUserMenuOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-gray-50 flex items-center justify-between"
                      >
                        Sign Out <LogOut className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={onLoginClick}
                  className="hidden sm:block px-3 py-1.5 text-xs font-bold bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Log In
                </button>
              )}
              
              <button
                onClick={onOpenSearch}
                className="p-1 text-gray-900 hover:text-gray-500 transition-colors"
                title="Search"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2} />
              </button>
              
              <button
                onClick={onOpenCart}
                className="p-1 text-gray-900 hover:text-gray-500 transition-colors relative flex items-center gap-1.5"
                title="Cart"
              >
                <div className="relative">
                  <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2} />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 sm:-top-1.5 sm:-right-1.5 bg-gray-900 text-white text-[9px] font-bold w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Secondary Category Navigation Strip (Desktop) */}
        <div className="hidden lg:flex items-center justify-center space-x-8 py-2.5 border-t border-gray-100 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
          {categoriesNav.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              className="hover:text-black transition-colors py-1"
            >
              {cat.label}
            </button>
          ))}
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex justify-start">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}></div>
          <div className="relative w-[80%] max-w-sm bg-white h-full p-6 overflow-y-auto shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center pb-6 mb-2 border-b border-gray-100">
                <span className="font-bold text-sm text-gray-900 uppercase tracking-widest">
                  Menu
                </span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 -mr-2 text-gray-400 hover:text-gray-900"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col space-y-4 py-4 text-xs font-bold uppercase tracking-wider text-gray-900">
                <button
                  onClick={() => {
                    setActiveView("home");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left py-2 hover:text-gray-500 transition-colors"
                >
                  Home
                </button>
                <button
                  onClick={() => {
                    setSelectedCategory("all");
                    setActiveView("shop");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left py-2 hover:text-gray-500 transition-colors"
                >
                  Shop All
                </button>
                <button
                  onClick={() => {
                    setActiveView("brands");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left py-2 hover:text-gray-500 transition-colors"
                >
                  Brands Directory
                </button>
                <button
                  onClick={() => {
                    setActiveView("about");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left py-2 hover:text-gray-500 transition-colors"
                >
                  About Us
                </button>
                <button
                  onClick={() => {
                    setActiveView("contact");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left py-2 hover:text-gray-500 transition-colors"
                >
                  Contact
                </button>
              </div>
              
              <div className="pt-4 mt-2 border-t border-gray-100">
                <p className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-4">Categories</p>
                <div className="space-y-4">
                  {categoriesNav.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleCategoryClick(cat.id)}
                      className="w-full text-left py-1 text-gray-600 text-xs font-medium hover:text-gray-900"
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="pt-6 mt-6 border-t border-gray-100 space-y-4">
              <div className="text-[10px] text-gray-500 uppercase tracking-wider">
                <p className="font-bold text-gray-900 mb-1">TISFY SHOP</p>
                <p>WhatsApp: +91 6363250118</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
