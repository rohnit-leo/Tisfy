import React from "react";
import { PageView } from "../../types";
import { BRANDS } from "../../data/brands";

interface BrandsShowcaseProps {
  setActiveView: (view: PageView) => void;
  onSelectBrand: (brandName: string) => void;
}

export const BrandsShowcase: React.FC<BrandsShowcaseProps> = ({
  setActiveView,
  onSelectBrand,
}) => {
  return (
    <section className="py-8 sm:py-12 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg sm:text-xl font-bold text-[#141414] uppercase tracking-wide">
            Top Brands
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
          {BRANDS.map((b) => (
            <div
              key={b.id}
              onClick={() => {
                onSelectBrand(b.name);
                setActiveView("shop");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="group bg-white rounded-lg border border-gray-100 hover:border-gray-200 transition-all cursor-pointer p-4 flex flex-col items-center justify-center gap-3 hover:shadow-sm"
            >
              <div className="w-16 h-16 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center p-2 group-hover:scale-105 transition-transform">
                <img src={b.logo} alt={b.name} className="w-full h-full object-contain mix-blend-multiply" />
              </div>
              <h4 className="font-semibold text-gray-900 text-xs text-center group-hover:text-blue-600 transition-colors uppercase tracking-wider">
                {b.name}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
