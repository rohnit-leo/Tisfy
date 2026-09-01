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
  MessageSquare
} from "lucide-react";
import { PageView, ProductCategory, SiteSettings } from "../types";

interface FooterProps {
  setActiveView: (view: PageView) => void;
  setSelectedCategory?: (cat: ProductCategory) => void;
  siteSettings?: SiteSettings;
}

export const Footer: React.FC<FooterProps> = ({ setActiveView, setSelectedCategory, siteSettings }) => {
  const handleCatClick = (cat: ProductCategory) => {
    if (setSelectedCategory) {
      setSelectedCategory(cat);
      setActiveView("shop");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleNavClick = (view: PageView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const logoUrl = siteSettings?.logoUrl || "https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/IMG_3161.PNG";
  const address = siteSettings?.address || "301 R.K Plaza, Basement Shop B-1, Old Tharagupet, Bengaluru – 560053";
  const phone = siteSettings?.phone || "+91 6363250118";
  const email = siteSettings?.email || "info@tisfyshop.com";
  const whatsappNumber = (siteSettings?.whatsappNumber || "916363250118").replace(/\D/g, "");

  return (
    <footer className="bg-gray-50 text-gray-900 pt-16 pb-8 border-t border-gray-200 font-sans">
      {/* Top Value Proposition Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 mb-12 border-b border-gray-200">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col items-center text-center gap-3">
            <div className="p-3 bg-white rounded-full text-gray-900 shadow-sm border border-gray-100">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm mb-1">
                100% Authentic
              </h4>
              <p className="text-xs text-gray-500">
                Direct brand sourcing with genuine seals.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center text-center gap-3">
            <div className="p-3 bg-white rounded-full text-gray-900 shadow-sm border border-gray-100">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm mb-1">
                Express Shipping
              </h4>
              <p className="text-xs text-gray-500">
                Free delivery on orders above ₹{siteSettings?.freeShippingThreshold || 999}.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center text-center gap-3">
            <div className="p-3 bg-white rounded-full text-gray-900 shadow-sm border border-gray-100">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm mb-1">
                Pro Grade
              </h4>
              <p className="text-xs text-gray-500">
                Trusted by 5,000+ hair colorists & salons.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center text-center gap-3">
            <div className="p-3 bg-white rounded-full text-gray-900 shadow-sm border border-gray-100">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm mb-1">
                24/7 Support
              </h4>
              <p className="text-xs text-gray-500">
                Instant consultation on {phone}.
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
            <div className="h-10 w-auto">
              <img
                src={logoUrl}
                alt={siteSettings?.siteTitle || "Tisfy Shop Logo"}
                className="h-full w-auto object-contain max-h-12"
              />
            </div>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed pr-4">
            {siteSettings?.siteTitle || "Tisfy Shop"} is India's premier online marketplace for authentic professional salon products, haircare, skincare, makeup, and high-performance beauty appliances.
          </p>

          <div className="space-y-2 text-xs text-gray-600 pt-2">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-gray-400" />
              <span>
                {address}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 shrink-0 text-gray-400" />
              <span>{phone}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 shrink-0 text-gray-400" />
              <span>{email}</span>
            </div>
          </div>

          <div className="pt-2">
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded text-xs font-bold transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" /> WhatsApp Support
            </a>
          </div>
        </div>

        {/* Column 2: Categories */}
        <div>
          <h4 className="font-bold text-[10px] mb-4 uppercase tracking-widest text-gray-900">
            Shop
          </h4>
          <ul className="space-y-2 text-xs text-gray-500">
            <li>
              <button onClick={() => handleCatClick("haircare")} className="hover:text-gray-900 transition-colors">
                Haircare
              </button>
            </li>
            <li>
              <button onClick={() => handleCatClick("beauty-electronics")} className="hover:text-gray-900 transition-colors">
                Appliances
              </button>
            </li>
            <li>
              <button onClick={() => handleCatClick("skincare")} className="hover:text-gray-900 transition-colors">
                Skincare
              </button>
            </li>
            <li>
              <button onClick={() => handleCatClick("makeup")} className="hover:text-gray-900 transition-colors">
                Makeup
              </button>
            </li>
            <li>
              <button onClick={() => handleCatClick("press-on-nails")} className="hover:text-gray-900 transition-colors">
                Nails
              </button>
            </li>
            <li>
              <button onClick={() => handleCatClick("salon-essentials")} className="hover:text-gray-900 transition-colors">
                Essentials
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Information */}
        <div>
          <h4 className="font-bold text-[10px] mb-4 uppercase tracking-widest text-gray-900">
            Information
          </h4>
          <ul className="space-y-2 text-xs text-gray-500">
            <li>
              <button onClick={() => handleNavClick("about")} className="hover:text-gray-900 transition-colors">
                About Us
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick("contact")} className="hover:text-gray-900 transition-colors">
                Contact
              </button>
            </li>
            <li>
              <button className="hover:text-gray-900 transition-colors">
                Shipping Policy
              </button>
            </li>
            <li>
              <button className="hover:text-gray-900 transition-colors">
                Returns & Exchanges
              </button>
            </li>
            <li>
              <button className="hover:text-gray-900 transition-colors">
                Privacy Policy
              </button>
            </li>
            <li>
              <button className="hover:text-gray-900 transition-colors">
                Terms of Service
              </button>
            </li>
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div>
          <h4 className="font-bold text-[10px] mb-4 uppercase tracking-widest text-gray-900">
            Newsletter
          </h4>
          <p className="text-xs text-gray-500 mb-4">
            Subscribe to receive updates, access to exclusive deals, and more.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Email address"
              className="w-full px-3 py-2 border border-gray-300 rounded-l text-xs focus:outline-none focus:border-gray-900"
            />
            <button className="px-4 py-2 bg-gray-900 text-white rounded-r text-xs font-bold hover:bg-black transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Mandatory Developer Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-400 gap-4">
        <div>
          <p>© {new Date().getFullYear()} Tisfy Shop. All rights reserved.</p>
        </div>

        {/* MANDATORY DEVELOPER CREDIT */}
        <div className="flex items-center space-x-2">
          <span>Tisfy x NextureX</span>
          <span>|</span>
          <a
            href="https://nexturex.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-900 transition-colors"
          >
            Developed by <span className="font-bold">NextureX</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
