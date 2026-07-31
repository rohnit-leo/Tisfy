import React, { useState } from "react";
import { Sparkles, ShieldCheck, Search, Filter } from "lucide-react";
import { INGREDIENTS } from "../../data/ingredients";
import { IngredientInfo } from "../../types";

export const IngredientExplorer: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeIngredient, setActiveIngredient] = useState<IngredientInfo>(INGREDIENTS[0]);

  const filtered = selectedCategory === "all"
    ? INGREDIENTS
    : INGREDIENTS.filter((ing) => ing.category.toLowerCase().includes(selectedCategory.toLowerCase()));

  return (
    <section className="py-16 bg-stone-50 border-y border-stone-200/80 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-amber-800 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Formulation Transparency
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-stone-900 mt-1">
              Interactive Ingredient Encyclopedia
            </h2>
          </div>

          <div className="flex gap-2 mt-4 md:mt-0">
            {["all", "haircare", "skincare"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                  selectedCategory === cat
                    ? "bg-stone-900 text-white shadow-sm"
                    : "bg-white text-stone-700 border border-stone-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Ingredient Cards */}
          <div className="lg:col-span-5 space-y-3 max-h-[600px] overflow-y-auto pr-1">
            {filtered.map((ing) => (
              <div
                key={ing.id}
                onClick={() => setActiveIngredient(ing)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  activeIngredient.id === ing.id
                    ? "bg-stone-900 text-white border-stone-900 shadow-md"
                    : "bg-white text-stone-900 border-stone-200 hover:border-amber-400"
                }`}
              >
                <div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider block ${
                    activeIngredient.id === ing.id ? "text-amber-300" : "text-amber-800"
                  }`}>
                    {ing.scientificName}
                  </span>
                  <h4 className="font-serif font-bold text-sm mt-0.5">{ing.name}</h4>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  activeIngredient.id === ing.id ? "bg-stone-800 text-amber-300" : "bg-stone-100 text-stone-600"
                }`}>
                  Safety: {ing.safetyRating}
                </span>
              </div>
            ))}
          </div>

          {/* Right Column: Detailed Breakdown */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-stone-200/90 shadow-xl space-y-6">
            <div className="flex justify-between items-start pb-4 border-b border-stone-200">
              <div>
                <span className="text-xs uppercase font-bold tracking-widest text-amber-800 block">
                  {activeIngredient.scientificName}
                </span>
                <h3 className="font-serif text-2xl font-bold text-stone-900 mt-0.5">
                  {activeIngredient.name}
                </h3>
              </div>
              <span className="px-3 py-1 bg-emerald-100 text-emerald-800 font-bold text-xs rounded-full">
                Dermatologically Tested
              </span>
            </div>

            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              {activeIngredient.description}
            </p>

            <div className="p-4 bg-amber-50/80 rounded-2xl border border-amber-200/80 space-y-2">
              <h4 className="font-serif font-bold text-stone-900 text-xs uppercase tracking-wider">
                Clinical Benefits:
              </h4>
              <ul className="list-disc list-inside space-y-1 text-xs text-stone-700">
                {activeIngredient.benefits.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-serif font-bold text-stone-900 text-xs uppercase tracking-wider mb-2">
                Found in these TISFY SHOP Formulations:
              </h4>
              <div className="flex flex-wrap gap-2">
                {(activeIngredient.matchedProducts || []).map((pName, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-stone-100 text-stone-800 rounded-xl text-xs font-semibold border border-stone-200"
                  >
                    • {pName}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
