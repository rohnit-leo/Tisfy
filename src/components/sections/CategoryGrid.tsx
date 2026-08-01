import React from "react";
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
      title: "Haircare",
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: "skincare",
      title: "Skincare",
      image: "https://images.unsplash.com/photo-1512290900673-70020f18a5f8?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: "makeup",
      title: "Makeup",
      image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: "beauty-electronics",
      title: "Appliances",
      image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: "press-on-nails",
      title: "Nails",
      image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: "salon-essentials",
      title: "Essentials",
      image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=400&q=80",
    },
  ];

  const handleSelect = (catId: string) => {
    setSelectedCategory(catId as ProductCategory);
    setActiveView("shop");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="py-8 sm:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg sm:text-xl font-bold text-[#141414] uppercase tracking-wide">
            Shop by Category
          </h2>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => handleSelect(cat.id)}
              className="group cursor-pointer flex flex-col items-center"
            >
              <div className="w-full aspect-square overflow-hidden bg-gray-100 rounded-lg mb-3 shadow-sm border border-black/5">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  loading="lazy"
                />
              </div>
              <h3 className="font-semibold text-[#141414] text-[11px] sm:text-xs uppercase tracking-wide group-hover:text-[#C5A059] transition-colors text-center">
                {cat.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
