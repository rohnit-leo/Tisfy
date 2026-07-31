import React from "react";
import { Sparkles, ShieldCheck, ArrowRight, Scissors, Star, Truck } from "lucide-react";
import { PageView } from "../../types";

interface HeroBannerProps {
  setActiveView: (view: PageView) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ setActiveView }) => {
  return (
    <section className="relative overflow-hidden bg-[#FDFCFB] py-12 lg:py-20 font-sans border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Editorial Headlines & Copy */}
          <div className="lg:col-span-5 space-y-6 text-left">
            {/* Gold Line Label Accent */}
            <div className="inline-flex items-center space-x-2">
              <div className="h-[1px] w-8 bg-[#C5A059]"></div>
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#C5A059] font-bold">
                Exclusive Salon Care
              </span>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-[0.95] text-[#141414] font-normal tracking-tight">
              The Science <br />
              <span className="italic font-serif text-[#C5A059]">of Glow.</span>
            </h1>

            {/* Sub-headline Copy */}
            <p className="text-[#141414]/70 text-xs sm:text-sm leading-relaxed max-w-md font-normal">
              Tisfy Shop curates the world's most elite professional beauty essentials. From the precision of Dyson to the chemistry of Olaplex—elevate your ritual to 100% authentic salon perfection.
            </p>

            {/* Editorial Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setActiveView("shop")}
                className="bg-[#C5A059] hover:bg-[#B38F48] text-[#141414] font-bold px-7 py-3.5 text-[11px] uppercase tracking-[0.15em] transition-all flex items-center gap-2 group shadow-sm hover:shadow-md"
              >
                <span>Shop The Edit</span>
                <ArrowRight className="w-4 h-4 text-[#141414] group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setActiveView("ai-routine")}
                className="bg-white hover:bg-[#F5F2ED] text-[#141414] border border-black/10 font-bold px-6 py-3.5 text-[11px] uppercase tracking-[0.15em] transition-all flex items-center gap-2 shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Routine Finder</span>
              </button>

              <button
                onClick={() => setActiveView("salon-pro")}
                className="border border-[#141414]/20 hover:border-[#141414] text-[#141414] px-5 py-3.5 text-[11px] uppercase tracking-[0.15em] font-medium transition-all flex items-center gap-1.5"
              >
                <Scissors className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Pro Wholesale</span>
              </button>
            </div>

            {/* Trust Indicators Strip */}
            <div className="pt-6 border-t border-black/5 grid grid-cols-3 gap-4 max-w-md text-[#141414]">
              <div>
                <span className="text-[10px] font-black tracking-widest uppercase block">100% Authentic</span>
                <span className="text-[9px] opacity-50 uppercase tracking-wider block mt-0.5">Direct Importer</span>
              </div>
              <div>
                <span className="text-[10px] font-black tracking-widest uppercase block">Pro Grade</span>
                <span className="text-[9px] opacity-50 uppercase tracking-wider block mt-0.5">5,000+ Salons</span>
              </div>
              <div>
                <span className="text-[10px] font-black tracking-widest uppercase block">Express Dispatch</span>
                <span className="text-[9px] opacity-50 uppercase tracking-wider block mt-0.5">Pan-India Delivery</span>
              </div>
            </div>
          </div>

          {/* Right Column: Artistic Asymmetrical Visual Showcase */}
          <div className="lg:col-span-7 bg-[#F5F2ED] rounded-3xl p-6 sm:p-12 relative overflow-hidden min-h-[420px] sm:min-h-[500px] flex items-center justify-center border border-black/5 shadow-inner">
            {/* Asymmetrical Decorative Ring */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[460px] h-[340px] sm:h-[460px] border border-black/5 rounded-full pointer-events-none"></div>

            {/* Floating Hero Card (L'Oreal / Olaplex) */}
            <div className="relative z-10 w-full max-w-sm sm:max-w-md bg-white shadow-2xl p-5 border border-black/5 transform -rotate-1 hover:rotate-0 transition-transform duration-500">
              <div className="aspect-4/3 bg-[#F8F8F8] relative overflow-hidden rounded-lg">
                <img
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80"
                  alt="Luxury Salon Care"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                <div className="absolute top-3 right-3 bg-[#141414]/90 backdrop-blur-md text-[#C5A059] text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border border-[#C5A059]/30">
                  Direct Import
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[9px] block uppercase opacity-75 tracking-widest">Bestseller</span>
                  <span className="text-base font-serif font-bold italic block">L'Oréal Metal Detox & Olaplex Bond Repair</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs pt-2 border-t border-black/5">
                <div className="flex items-center gap-1.5 text-[#141414]">
                  <Star className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
                  <span className="font-bold">4.9 / 5</span>
                  <span className="text-[#141414]/50 text-[10px]">(5,240 Verified Salon Reviews)</span>
                </div>
                <span className="font-serif italic text-[#C5A059] font-bold text-xs">Official Partner</span>
              </div>
            </div>

            {/* Floating AI Routine Glassmorphism Widget */}
            <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 p-5 backdrop-blur-xl bg-white/80 border border-white/90 shadow-2xl max-w-[260px] sm:max-w-xs z-20 hidden sm:block rounded-xl">
              <div className="flex items-center justify-between mb-3 border-b border-black/10 pb-2">
                <span className="text-[9px] font-bold uppercase tracking-widest text-[#141414]">
                  AI Beauty Concierge
                </span>
                <span className="w-2 h-2 rounded-full bg-[#C5A059] animate-ping"></span>
              </div>
              
              <div className="space-y-2.5 text-[11px]">
                <div className="flex justify-between items-center text-[#141414]">
                  <span className="opacity-60">Hair Texture</span>
                  <span className="font-semibold text-[10px] uppercase">Type 2C / Color-Treated</span>
                </div>
                <div className="flex justify-between items-center text-[#141414]">
                  <span className="opacity-60">Bond Repair</span>
                  <div className="w-20 h-1.5 bg-black/10 rounded-full overflow-hidden">
                    <div className="h-full w-4/5 bg-[#C5A059] rounded-full"></div>
                  </div>
                </div>
                <div className="pt-2 flex items-center justify-between border-t border-black/5">
                  <span className="text-[11px] font-serif italic text-[#141414] font-medium">
                    Rec: Olaplex No. 3 Repair
                  </span>
                  <button
                    onClick={() => setActiveView("ai-routine")}
                    className="w-6 h-6 rounded-full bg-[#141414] flex items-center justify-center hover:bg-[#C5A059] transition-colors"
                  >
                    <ArrowRight className="w-3 h-3 text-white" />
                  </button>
                </div>
              </div>
            </div>

            {/* Vertical Brand Overlay */}
            <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden xl:flex flex-col space-y-12 items-center opacity-30 select-none pointer-events-none">
              <span className="text-[9px] font-bold uppercase tracking-[0.4em] -rotate-90 whitespace-nowrap text-[#141414]">
                DYSON BEAUTY
              </span>
              <span className="text-[9px] font-bold uppercase tracking-[0.4em] -rotate-90 whitespace-nowrap text-[#141414]">
                OLAPLEX NO. 3
              </span>
              <span className="text-[9px] font-bold uppercase tracking-[0.4em] -rotate-90 whitespace-nowrap text-[#141414]">
                WELLA PROFESSIONALS
              </span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
