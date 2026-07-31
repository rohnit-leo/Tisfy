import React from "react";
import {
  ShieldCheck,
  Truck,
  Award,
  Headphones,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Sparkles,
  Scissors
} from "lucide-react";
import { PageView, ProductCategory } from "../types";

interface FooterProps {
  setActiveView: (view: PageView) => void;
  setSelectedCategory: (cat: ProductCategory) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveView, setSelectedCategory }) => {
  const handleCatClick = (cat: ProductCategory) => {
    setSelectedCategory(cat);
    setActiveView("shop");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavClick = (view: PageView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#FDFCFB] text-[#141414] pt-16 pb-8 border-t border-black/10 font-sans">
      {/* Top Value Proposition Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 mb-12 border-b border-black/5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#F5F2ED] rounded-xl text-[#C5A059] border border-black/5">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-[#141414] font-serif font-bold text-base mb-1">
                100% Authentic Guarantee
              </h4>
              <p className="text-xs text-[#141414]/60 leading-relaxed">
                Direct brand sourcing with verifiable import batch codes and genuine manufacturer seals.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#F5F2ED] rounded-xl text-[#C5A059] border border-black/5">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-[#141414] font-serif font-bold text-base mb-1">
                Pan-India Express Shipping
              </h4>
              <p className="text-xs text-[#141414]/60 leading-relaxed">
                Free express delivery on orders above ₹999. Temperature-controlled protective packaging.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#F5F2ED] rounded-xl text-[#C5A059] border border-black/5">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-[#141414] font-serif font-bold text-base mb-1">
                Salon Quality & Pro Grade
              </h4>
              <p className="text-xs text-[#141414]/60 leading-relaxed">
                Trusted by 5,000+ hair colorists, salon owners, and celebrity stylists across India.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#F5F2ED] rounded-xl text-[#C5A059] border border-black/5">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-[#141414] font-serif font-bold text-base mb-1">
                Direct Concierge Support
              </h4>
              <p className="text-xs text-[#141414]/60 leading-relaxed">
                Instant consultation & order assistance on 6363250118 with hair care experts.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Link Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12">
        {/* Column 1: Brand Info & Address */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-xl bg-white border border-black/10 p-1 shadow-xs">
              <img
                src="https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/IMG_3161.PNG"
                alt="Tisfy Shop Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex items-baseline space-x-1.5">
              <span className="font-serif text-2xl font-black italic tracking-tight uppercase text-[#141414]">
                Tisfy
              </span>
              <span className="text-[10px] tracking-[0.2em] font-bold text-[#141414]/60 uppercase font-sans">
                Shop
              </span>
            </div>
          </div>
          <p className="text-xs text-[#141414]/70 leading-relaxed pr-4">
            Tisfy Shop is India's premier online marketplace for authentic professional salon products, haircare, skincare, makeup, and high-performance beauty appliances.
          </p>

          <div className="space-y-2 text-xs text-[#141414]/80 pt-2">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
              <span>
                301 R.K Plaza, Basement Shop B-1, Old Tharagupet, Bengaluru – 560053, Karnataka, India
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
              <span>Phone / WhatsApp Concierge: +91 6363250118</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#C5A059] shrink-0" />
              <span>Email: info@tisfyshop.com</span>
            </div>
          </div>

          {/* WhatsApp Direct CTA */}
          <div className="pt-2">
            <a
              href="https://wa.me/916363250118?text=Hello%20TISFY%20SHOP%2C%20I%20would%20like%20to%20place%20an%20order"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#141414] hover:bg-black text-white rounded-full text-xs font-semibold tracking-wider uppercase transition-all shadow-sm"
            >
              <Phone className="w-3.5 h-3.5 text-[#C5A059]" /> Connect on WhatsApp
            </a>
          </div>
        </div>

        {/* Column 2: Categories */}
        <div>
          <h4 className="text-[#141414] font-serif font-bold text-xs mb-4 uppercase tracking-[0.15em]">
            Collections
          </h4>
          <ul className="space-y-2 text-xs text-[#141414]/70">
            <li>
              <button onClick={() => handleCatClick("haircare")} className="hover:text-[#C5A059] transition-colors">
                Professional Haircare
              </button>
            </li>
            <li>
              <button onClick={() => handleCatClick("hair-styling")} className="hover:text-[#C5A059] transition-colors">
                Hair Treatments & Serums
              </button>
            </li>
            <li>
              <button onClick={() => handleCatClick("beauty-electronics")} className="hover:text-[#C5A059] transition-colors">
                Styling Appliances & Electronics
              </button>
            </li>
            <li>
              <button onClick={() => handleCatClick("skincare")} className="hover:text-[#C5A059] transition-colors">
                Dermaceutical Skincare
              </button>
            </li>
            <li>
              <button onClick={() => handleCatClick("makeup")} className="hover:text-[#C5A059] transition-colors">
                Luxury Makeup
              </button>
            </li>
            <li>
              <button onClick={() => handleCatClick("press-on-nails")} className="hover:text-[#C5A059] transition-colors">
                Luxe Press-On Nails
              </button>
            </li>
            <li>
              <button onClick={() => handleCatClick("salon-essentials")} className="hover:text-[#C5A059] transition-colors">
                Salon Backbar Essentials
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Interactive Portals */}
        <div>
          <h4 className="text-[#141414] font-serif font-bold text-xs mb-4 uppercase tracking-[0.15em]">
            Pro Tools
          </h4>
          <ul className="space-y-2 text-xs text-[#141414]/70">
            <li>
              <button onClick={() => handleNavClick("ai-routine")} className="hover:text-[#C5A059] transition-colors flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#C5A059]" /> AI Routine Finder
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("quiz")} className="hover:text-[#C5A059] transition-colors">
                Hair & Skin Diagnosis
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("salon-pro")} className="hover:text-[#C5A059] transition-colors flex items-center gap-1">
                <Scissors className="w-3 h-3 text-[#C5A059]" /> Salon Pro Wholesale
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("authenticity")} className="hover:text-[#C5A059] transition-colors">
                Batch Code Verification
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("ingredients")} className="hover:text-[#C5A059] transition-colors">
                Active Ingredients Library
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("journal")} className="hover:text-[#C5A059] transition-colors">
                Beauty Journal & Trends
              </button>
            </li>
          </ul>
        </div>

        {/* Column 4: Quick Enquiries & Forms */}
        <div>
          <h4 className="text-[#141414] font-serif font-bold text-xs mb-4 uppercase tracking-[0.15em]">
            Enquiries
          </h4>
          <ul className="space-y-2 text-xs text-[#141414]/70">
            <li>
              <button onClick={() => handleNavClick("forms")} className="hover:text-[#C5A059] transition-colors">
                Wholesale & Bulk Orders
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("forms")} className="hover:text-[#C5A059] transition-colors">
                Become a Partner
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("forms")} className="hover:text-[#C5A059] transition-colors">
                Salon Equipment Request
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("forms")} className="hover:text-[#C5A059] transition-colors">
                Return & Exchange Request
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("contact")} className="hover:text-[#C5A059] transition-colors">
                Contact Customer Care
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("orders")} className="hover:text-[#C5A059] transition-colors">
                My Orders & Receipts
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal & Mandatory Developer Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-black/5 flex flex-col md:flex-row justify-between items-center text-xs text-[#141414]/60 gap-4">
        <div>
          <p>© {new Date().getFullYear()} Tisfy Shop. All rights reserved. 100% Authentic Salon Beauty Marketplace.</p>
          <p className="text-[10px] text-[#141414]/40 mt-0.5">
            Registered Address: 301 R.K Plaza, Basement Shop B-1, Old Tharagupet, Bengaluru – 560053
          </p>
        </div>

        {/* MANDATORY DEVELOPER CREDIT */}
        <div className="flex items-center space-x-3 text-[11px]">
          <div className="flex items-center space-x-2">
            <div className="w-1.5 h-1.5 bg-[#C5A059] rounded-full"></div>
            <span className="text-[10px] tracking-widest text-[#141414]/50 uppercase">Tisfy x NextureX</span>
          </div>
          <a
            href="https://nexturex.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-medium text-[#141414]/60 hover:text-[#141414] transition-colors"
          >
            Developed by <span className="font-black text-[#141414]">NextureX</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
