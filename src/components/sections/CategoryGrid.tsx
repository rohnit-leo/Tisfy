import React from "react";
import { ArrowUpRight, Sparkles, Scissors, Cpu, Heart, Palette, Layers } from "lucide-react";
import { PageView, ProductCategory } from "../../types";

interface CategoryGridProps {
  setActiveView: (view: PageView) => void;
  setSelectedCategory: (cat: ProductCategory) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  setActiveView,
  setSelectedCategory,
}) => {
  const categories = [
    {
      id: "haircare",
      title: "Professional Haircare",
      subtitle: "Olaplex, L'Oréal, Wella, Moroccanoil",
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
      icon: Sparkles,
      count: "45+ Products"
    },
    {
      id: "beauty-electronics",
      title: "Beauty Electronics",
      subtitle: "Dyson Airwrap, Ikonic, Wahl, Philips",
      image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=800&q=80",
      icon: Cpu,
      count: "22+ Products"
    },
    {
      id: "skincare",
      title: "Dermaceutical Skincare",
      subtitle: "O3+ Oxygen Facials, Cetaphil, Plum",
      image: "https://images.unsplash.com/photo-1512290900673-70020f18a5f8?auto=format&fit=crop&w=800&q=80",
      icon: Heart,
      count: "30+ Products"
    },
    {
      id: "makeup",
      title: "Luxury Makeup",
      subtitle: "MAC Studio Fix, Maybelline, Brushes",
      image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80",
      icon: Palette,
      count: "18+ Products"
    },
    {
      id: "press-on-nails",
      title: "Luxe Press-On Nails",
      subtitle: "Almond Chrome, Gel Tips & Waterproof Glue",
      image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80",
      icon: Layers,
      count: "15+ Sets"
    },
    {
      id: "salon-essentials",
      title: "Salon Essentials",
      subtitle: "Professional Clippers, Scissors & Capes",
      image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80",
      icon: Scissors,
      count: "25+ Backbar Items"
    },
  ];

  const handleSelect = (catId: string) => {
    setSelectedCategory(catId as ProductCategory);
    setActiveView("shop");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="py-16 bg-stone-50 border-y border-stone-200/80 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-amber-800">
              Curated Professional Marketplace
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-stone-900 mt-1">
              Shop By Salon Category
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-500 max-w-md mt-2 md:mt-0 leading-relaxed">
            Every product is handpicked from official brand importers and rigorously tested for salon standards.
          </p>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                onClick={() => handleSelect(cat.id)}
                className="group cursor-pointer bg-[#FDFCFB] rounded-2xl overflow-hidden border border-black/5 hover:border-[#C5A059] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative aspect-16/10 overflow-hidden bg-[#F5F2ED]">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute top-2 left-2 sm:top-4 sm:left-4 bg-white/90 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold text-[#141414] border border-black/5">
                    {cat.count}
                  </div>
                </div>

                <div className="p-3 sm:p-5 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-[#C5A059] font-bold text-[9px] sm:text-xs mb-0.5 sm:mb-1">
                      <Icon className="w-3 h-3 shrink-0" />
                      <span className="truncate max-w-[120px] sm:max-w-none">{cat.subtitle}</span>
                    </div>
                    <h3 className="font-serif font-bold text-[#141414] text-xs sm:text-lg group-hover:text-[#C5A059] transition-colors">
                      {cat.title}
                    </h3>
                  </div>

                  <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-[#F5F2ED] group-hover:bg-[#C5A059] group-hover:text-white flex items-center justify-center transition-all shrink-0 ml-2 sm:ml-4">
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-[#141414] group-hover:text-white" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
