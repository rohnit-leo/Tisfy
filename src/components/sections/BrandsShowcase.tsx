import React from "react";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { BRANDS } from "../../data/brands";
import { PageView } from "../../types";

interface BrandsShowcaseProps {
  setActiveView: (view: PageView) => void;
  onSelectBrand: (brandName: string) => void;
}

export const BrandsShowcase: React.FC<BrandsShowcaseProps> = ({
  setActiveView,
  onSelectBrand,
}) => {
  return (
    <section className="py-16 bg-[#FDFCFB] border-y border-black/5 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 mb-2">
            <div className="h-[1px] w-6 bg-[#C5A059]"></div>
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#C5A059] flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" /> Authorized Import Partners
            </span>
            <div className="h-[1px] w-6 bg-[#C5A059]"></div>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#141414]">
            Global Luxury <span className="italic font-serif text-[#C5A059]">Houses</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#141414]/60 mt-2">
            100% genuine formulation guarantee backed by verified manufacturer import batch codes.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {BRANDS.map((b) => (
            <div
              key={b.id}
              onClick={() => {
                onSelectBrand(b.name);
                setActiveView("shop");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="group p-5 bg-[#F5F2ED] hover:bg-white rounded-2xl border border-black/5 hover:border-[#C5A059] transition-all cursor-pointer text-center space-y-2 flex flex-col items-center justify-between shadow-xs hover:shadow-md"
            >
              <div className="w-12 h-12 rounded-xl bg-white border border-black/10 flex items-center justify-center overflow-hidden p-2 group-hover:scale-105 transition-transform">
                <img src={b.logo} alt={b.name} className="w-full h-full object-contain" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-[#141414] text-xs group-hover:text-[#C5A059]">
                  {b.name}
                </h4>
                <p className="text-[10px] text-[#141414]/50 font-medium">{b.country}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
