import React, { useState } from "react";
import { HelpCircle, Check, ArrowRight, RotateCcw, ShieldCheck, Sparkles } from "lucide-react";
import { Product } from "../../types";

interface HairSkinQuizProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const HairSkinQuiz: React.FC<HairSkinQuizProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
}) => {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    focusArea: "hair",
    primaryIssue: "",
    washFrequency: "",
    heatUsage: "",
  });

  const handleSelectOption = (key: string, value: string) => {
    setAnswers({ ...answers, [key]: value });
  };

  const handleNext = () => {
    setStep(step + 1);
  };

  const handleReset = () => {
    setStep(1);
    setAnswers({
      focusArea: "hair",
      primaryIssue: "",
      washFrequency: "",
      heatUsage: "",
    });
  };

  const getRecommendedProducts = (): Product[] => {
    if (answers.focusArea === "hair") {
      if (answers.primaryIssue.includes("Damage") || answers.primaryIssue.includes("Bleach")) {
        return products.filter((p) => p.brand === "Olaplex" || p.brand === "L'Oréal Professionnel");
      }
      if (answers.primaryIssue.includes("Frizz")) {
        return products.filter((p) => p.brand === "Moroccanoil" || p.brand === "Wella");
      }
      return products.filter((p) => p.category === "haircare");
    } else {
      return products.filter((p) => p.category === "skincare");
    }
  };

  return (
    <section className="py-16 bg-stone-50 border-y border-stone-200/80 font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200/90 shadow-xl space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-stone-200">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-amber-800 flex items-center gap-1">
                <HelpCircle className="w-3.5 h-3.5" /> Interactive Salon Diagnosis
              </span>
              <h2 className="font-serif text-2xl font-bold text-stone-900 mt-1">
                4-Step Hair & Skin Diagnostic Quiz
              </h2>
            </div>
            <span className="text-xs font-bold text-stone-500 bg-stone-100 px-3 py-1 rounded-full">
              Step {step} of 4
            </span>
          </div>

          {/* Quiz Question Steps */}
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="font-serif text-lg font-bold text-stone-900">
                1. What is your primary area of concern today?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    handleSelectOption("focusArea", "hair");
                    handleNext();
                  }}
                  className={`p-4 rounded-2xl border text-left font-bold text-sm transition-all ${
                    answers.focusArea === "hair"
                      ? "border-[#C5A059] bg-[#C5A059] text-white"
                      : "border-black/5 bg-[#F5F2ED] text-[#141414]/70 hover:border-[#C5A059]"
                  }`}
                >
                  Professional Haircare & Scalp Repair
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleSelectOption("focusArea", "skin");
                    handleNext();
                  }}
                  className={`p-4 rounded-2xl border text-left font-bold text-sm transition-all ${
                    answers.focusArea === "skin"
                      ? "border-[#C5A059] bg-[#C5A059] text-white"
                      : "border-black/5 bg-[#F5F2ED] text-[#141414]/70 hover:border-[#C5A059]"
                  }`}
                >
                  Dermaceutical Skincare & Facials
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="font-serif text-lg font-bold text-stone-900">
                2. What specific issue bothers you the most?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Bleach & Chemical Snapping Damage",
                  "Unruly Frizz in High Humidity",
                  "Scalp Dryness & Flaking",
                  "Dullness & Lack of Radiant Shine",
                  "Hyperpigmentation & Blemishes",
                  "Acne Marks & Open Pores",
                ].map((issue) => (
                  <button
                    key={issue}
                    type="button"
                    onClick={() => {
                      handleSelectOption("primaryIssue", issue);
                      handleNext();
                    }}
                    className="p-4 rounded-2xl border border-stone-200 hover:border-amber-500 hover:bg-amber-50/50 text-left text-xs font-semibold text-stone-800 transition-all"
                  >
                    • {issue}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h3 className="font-serif text-lg font-bold text-stone-900">
                3. How often do you wash or treat your hair/skin?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {["Daily Wash", "2-3 Times a Week", "Once a Week"].map((freq) => (
                  <button
                    key={freq}
                    type="button"
                    onClick={() => {
                      handleSelectOption("washFrequency", freq);
                      handleNext();
                    }}
                    className="p-4 rounded-2xl border border-stone-200 hover:border-amber-500 hover:bg-amber-50/50 text-center text-xs font-bold text-stone-800 transition-all"
                  >
                    {freq}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex justify-between items-center bg-amber-50 p-4 rounded-2xl border border-amber-200">
                <div>
                  <span className="text-amber-900 font-bold text-xs uppercase tracking-wider block">
                    Diagnostic Complete
                  </span>
                  <h3 className="font-serif text-lg font-bold text-stone-900 mt-0.5">
                    Your Customized Product Recommendations
                  </h3>
                </div>
                <button
                  onClick={handleReset}
                  className="px-3 py-1.5 bg-white border border-stone-300 text-stone-700 text-xs font-semibold rounded-xl hover:bg-stone-100 flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Retake
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {getRecommendedProducts().map((product) => (
                  <div
                    key={product.id}
                    className="p-4 bg-stone-50 rounded-2xl border border-stone-200 flex gap-4 items-center"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded-xl border border-stone-200 shrink-0"
                    />
                    <div className="flex-1 space-y-1">
                      <span className="text-[10px] uppercase font-bold text-amber-800">
                        {product.brand}
                      </span>
                      <h4 className="font-serif font-bold text-stone-900 text-xs line-clamp-1">
                        {product.name}
                      </h4>
                      <p className="font-serif font-bold text-stone-900 text-xs">
                        ₹{product.price.toLocaleString("en-IN")}
                      </p>
                      <div className="flex gap-2 pt-1">
                        <button
                          onClick={() => onSelectProduct(product)}
                          className="px-2.5 py-1 bg-stone-900 text-white text-[10px] font-bold rounded-lg hover:bg-amber-800"
                        >
                          View Details
                        </button>
                        <button
                          onClick={() => onAddToCart(product)}
                          className="px-2.5 py-1 bg-amber-500 text-stone-950 text-[10px] font-bold rounded-lg hover:bg-amber-600"
                        >
                          Add to Bag
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
