import React, { useState } from "react";
import { Search, X, ShieldCheck, ArrowRight, Star } from "lucide-react";
import { Product } from "../types";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
}) => {
  if (!isOpen) return null;

  const [query, setQuery] = useState("");

  const trendingSearches = [
    "Olaplex No. 3",
    "Dyson Airwrap",
    "L'Oreal Absolut Repair",
    "O3+ Facial Kit",
    "Niacinamide Serum",
    "Keratin Straightener",
    "Moroccanoil Argan"
  ];

  const filteredProducts = query.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.brand.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.keyIngredients.some((ing) => ing.toLowerCase().includes(query.toLowerCase())) ||
          p.concernsSolved.some((c) => c.toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/70 backdrop-blur-sm flex items-start justify-center pt-16 px-4 font-sans">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-stone-200 overflow-hidden animate-in fade-in slide-in-from-top-6 duration-200">
        {/* Search Input Bar */}
        <div className="p-4 sm:p-6 border-b border-stone-200 flex items-center gap-3">
          <Search className="w-5 h-5 text-amber-800 shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Search by product, brand (Olaplex, Dyson), ingredient (Niacinamide)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full text-sm sm:text-base text-stone-900 placeholder:text-stone-400 bg-transparent focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-stone-700 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Trending Suggestions */}
        <div className="p-4 sm:p-6 max-h-[60vh] overflow-y-auto space-y-4">
          {!query && (
            <div>
              <p className="text-xs uppercase font-bold tracking-wider text-stone-400 mb-2">
                Trending Searches in Beauty
              </p>
              <div className="flex flex-wrap gap-2">
                {trendingSearches.map((term, i) => (
                  <button
                    key={i}
                    onClick={() => setQuery(term)}
                    className="px-3 py-1.5 bg-stone-100 hover:bg-amber-100 text-stone-700 hover:text-amber-900 text-xs font-medium rounded-full transition-colors flex items-center gap-1"
                  >
                    <Search className="w-3 h-3 text-amber-700" /> {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Filtered Search Results */}
          {query && (
            <div>
              <p className="text-xs font-semibold text-stone-500 mb-3">
                Found {filteredProducts.length} results matching "{query}"
              </p>

              {filteredProducts.length === 0 ? (
                <div className="text-center py-8 text-stone-400 text-xs">
                  No matching salon products found. Try searching for "Olaplex", "Shampoo", or "Serum".
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => {
                        onSelectProduct(product);
                        onClose();
                      }}
                      className="p-3 hover:bg-amber-50/60 rounded-2xl transition-colors cursor-pointer flex items-center justify-between border border-transparent hover:border-amber-200"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded-xl border border-stone-200"
                        />
                        <div>
                          <span className="text-[10px] uppercase font-bold text-[#C5A059] block">
                            {product.brand}
                          </span>
                          <h4 className="font-serif font-bold text-[#141414] text-xs">
                            {product.name}
                          </h4>
                          <span className="text-[10px] text-[#141414]/60 flex items-center gap-1">
                            <Star className="w-3 h-3 fill-current text-yellow-400" /> {product.rating}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-serif font-bold text-[#141414] text-xs">
                          ₹{product.price.toLocaleString("en-IN")}
                        </span>
                        <ArrowRight className="w-4 h-4 text-[#141414]/40" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
