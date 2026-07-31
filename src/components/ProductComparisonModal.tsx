import React from "react";
import { X, Check, BarChart2, ShoppingBag } from "lucide-react";
import { Product } from "../types";

interface ProductComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  comparedProducts: Product[];
  onRemoveFromCompare: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductComparisonModal: React.FC<ProductComparisonModalProps> = ({
  isOpen,
  onClose,
  comparedProducts,
  onRemoveFromCompare,
  onAddToCart,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-stone-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto font-sans">
      <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200 relative p-6 sm:p-8 animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center pb-4 mb-6 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-amber-800" />
            <h2 className="font-serif font-bold text-2xl text-stone-900">
              Product Specification Matrix
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {comparedProducts.length === 0 ? (
          <div className="text-center py-12 space-y-3">
            <BarChart2 className="w-12 h-12 text-stone-300 mx-auto" />
            <p className="font-serif font-semibold text-stone-800 text-base">
              No Products Selected for Comparison
            </p>
            <p className="text-xs text-stone-500 max-w-xs mx-auto">
              Check the "compare" box on any product card in the catalog to compare up to 4 items side-by-side.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-stone-700 border-collapse">
              <thead>
                <tr className="border-b border-stone-200">
                  <th className="p-3 w-40 font-serif text-sm font-bold text-stone-900 bg-stone-50">
                    Feature / Spec
                  </th>
                  {comparedProducts.map((p) => (
                    <th key={p.id} className="p-3 min-w-[200px] text-center border-l border-stone-200">
                      <div className="space-y-2">
                        <button
                          onClick={() => onRemoveFromCompare(p)}
                          className="text-stone-400 hover:text-rose-600 text-[10px] uppercase font-bold tracking-wider block mx-auto"
                        >
                          Remove ×
                        </button>
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-20 h-20 object-cover rounded-xl border border-stone-200 mx-auto"
                        />
                        <span className="text-[10px] uppercase font-bold text-amber-800 block">
                          {p.brand}
                        </span>
                        <h4 className="font-serif font-semibold text-stone-900 text-xs leading-snug line-clamp-2">
                          {p.name}
                        </h4>
                        <span className="font-serif font-bold text-stone-900 text-sm block">
                          ₹{p.price.toLocaleString("en-IN")}
                        </span>
                        <button
                          onClick={() => onAddToCart(p)}
                          className="w-full py-1.5 bg-stone-900 hover:bg-amber-800 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                        >
                          <ShoppingBag className="w-3 h-3 text-amber-300" /> Add to Bag
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                <tr>
                  <td className="p-3 font-semibold text-stone-900 bg-stone-50">Rating</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-3 text-center border-l border-stone-200 font-bold">
                      ⭐ {p.rating} / 5 ({p.reviewCount})
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-stone-900 bg-stone-50">Category</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-3 text-center border-l border-stone-200 capitalize">
                      {p.category} ({p.subcategory})
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-stone-900 bg-stone-50">Hair / Skin Match</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-3 text-center border-l border-stone-200">
                      {p.hairOrSkinType.join(", ")}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-stone-900 bg-stone-50">Primary Key Actives</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-3 text-center border-l border-stone-200">
                      <ul className="space-y-1 text-[11px]">
                        {p.keyIngredients.map((ing, i) => (
                          <li key={i}>• {ing}</li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-stone-900 bg-stone-50">Main Benefits</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-3 border-l border-stone-200">
                      <ul className="space-y-1 text-[11px] list-disc list-inside">
                        {p.benefits.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-stone-900 bg-stone-50">Authenticity Guarantee</td>
                  {comparedProducts.map((p) => (
                    <td key={p.id} className="p-3 text-center border-l border-stone-200 text-emerald-700 font-semibold">
                      ✓ Verified Import Batch Code
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
