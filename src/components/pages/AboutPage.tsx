import React from "react";
import { ShieldCheck, Award, Building2, Truck, Scissors, Users } from "lucide-react";

export const AboutPage: React.FC = () => {
  return (
    <div className="py-12 bg-white font-sans min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Editorial Brand Intro */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase font-bold tracking-widest text-amber-800 flex items-center justify-center gap-1">
            <ShieldCheck className="w-4 h-4 text-amber-700" /> The TISFY SHOP Heritage
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-stone-900 leading-tight">
            Democratizing Global Salon Formulations Across India.
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            Headquartered in the historic Old Tharagupet trade hub of Bengaluru, TISFY SHOP was founded on a singular unyielding principle: Every salon professional and beauty lover deserves direct access to 100% authentic, unadulterated luxury formulations without grey-market markups or counterfeit risks.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 bg-stone-50 rounded-3xl border border-stone-200/90 space-y-3">
            <div className="w-12 h-12 bg-amber-100 text-amber-900 rounded-2xl flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg text-stone-900">Direct Importer Clearinghouse</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              We bypass intermediate distributors and procure directly from official brand importers in the USA, UK, France, and Japan. Every batch features holographic serial stickers.
            </p>
          </div>

          <div className="p-8 bg-stone-50 rounded-3xl border border-stone-200/90 space-y-3">
            <div className="w-12 h-12 bg-amber-100 text-amber-900 rounded-2xl flex items-center justify-center">
              <Scissors className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg text-stone-900">5,000+ Verified Salon Partners</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              From luxury chains in Indiranagar & Koramangala to independent hair studios in Mumbai and Delhi, TISFY SHOP powers top salon backbars with GST invoicing.
            </p>
          </div>

          <div className="p-8 bg-stone-50 rounded-3xl border border-stone-200/90 space-y-3">
            <div className="w-12 h-12 bg-amber-100 text-amber-900 rounded-2xl flex items-center justify-center">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg text-stone-900">Temperature-Controlled Express Logistics</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Active peptide and ceramide formulations require strict ambient temperature control. Our Bengaluru warehouse ensures heat-free storage and 24-hour dispatch.
            </p>
          </div>
        </div>

        {/* Office & Warehouse Address Details Card */}
        <div className="p-8 bg-stone-900 text-white rounded-3xl border border-stone-800 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-3">
            <span className="text-amber-400 font-bold text-xs uppercase tracking-wider block">
              Bengaluru Main Hub & Distribution Center
            </span>
            <h2 className="font-serif text-2xl font-bold text-white">Visit Our Trade Counter</h2>
            <div className="text-xs text-stone-300 space-y-1 leading-relaxed">
              <p className="font-bold text-white">TISFY SHOP Headquarters</p>
              <p>301 R.K Plaza, Basement Shop B-1, Old Tharagupet</p>
              <p>Bengaluru, Karnataka – 560053</p>
              <p className="pt-2 text-amber-300 font-semibold">
                Phone: 6363250118 • Email: info@tisfyshop.com
              </p>
            </div>
          </div>

          <div className="aspect-16/10 rounded-2xl overflow-hidden bg-stone-800 border border-stone-700">
            <img
              src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80"
              alt="TISFY SHOP Bengaluru Warehouse"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
