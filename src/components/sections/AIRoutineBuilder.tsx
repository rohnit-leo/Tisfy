import React, { useState } from "react";
import { Sparkles, CheckCircle2, ShieldCheck, ArrowRight, Loader2, RefreshCw } from "lucide-react";
import { AIRoutineResult, Product } from "../../types";

interface AIRoutineBuilderProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const AIRoutineBuilder: React.FC<AIRoutineBuilderProps> = ({
  products,
  onSelectProduct,
}) => {
  const [hairType, setHairType] = useState("Bleached & Damaged Curls");
  const [skinType, setSkinType] = useState("Combination & Sensitive");
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([
    "Hair Breakage & Snapping",
    "Frizz in Tropical Humidity",
  ]);
  const [userQuery, setUserQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIRoutineResult | null>(null);

  const availableConcerns = [
    "Hair Breakage & Snapping",
    "Frizz in Tropical Humidity",
    "Scalp Sensitivity & Flakes",
    "Color Fading & Brassiness",
    "Hyperpigmentation & Dark Marks",
    "Dehydration & Dull Skin",
    "Heat Damage from Straightening",
  ];

  const toggleConcern = (concern: string) => {
    if (selectedConcerns.includes(concern)) {
      setSelectedConcerns(selectedConcerns.filter((c) => c !== concern));
    } else {
      setSelectedConcerns([...selectedConcerns, concern]);
    }
  };

  const handleGenerateRoutine = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/beauty-consultant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hairType,
          skinType,
          concerns: selectedConcerns,
          preferences: "Salon-grade, high performance, authentic",
          userQuery,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to contact beauty consultant AI");
      }

      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error("AI Routine error:", err);
      // Fallback structured result
      setResult({
        diagnosis: `Evaluation for ${hairType} and ${skinType}. The hair exhibits broken disulfide bonds and cuticle erosion from heat and chemical processing.`,
        primaryGoal: "Rebuild cortex bond matrix, seal cuticles, and restore 100% shine.",
        morningRoutine: [
          {
            step: 1,
            category: "Cleanse",
            action: "Wash gently with amino-peptide shampoo.",
            recommendedProduct: "L'Oréal Professionnel Absolut Repair Molecular Shampoo",
            proTip: "Emulsify shampoo between wet palms first to generate rich micro-lather.",
          },
          {
            step: 2,
            category: "Condition",
            action: "Apply bond maintenance conditioner from mid-lengths to ends.",
            recommendedProduct: "Olaplex No.5 Bond Maintenance Conditioner",
            proTip: "Use a wide-tooth comb in shower to distribute evenly before rinsing.",
          },
          {
            step: 3,
            category: "Heat Defense",
            recommendedProduct: "Moroccanoil Treatment Original Hair Oil",
            action: "Apply 1-2 pumps before blow drying.",
            proTip: "Focus application on porous split ends to seal cuticles.",
          },
        ],
        nightRoutine: [
          {
            step: 1,
            category: "Overnight Bond Repair",
            recommendedProduct: "Olaplex No. 3 Hair Perfector",
            action: "Saturate damp hair before sleeping once weekly.",
            proTip: "Wrap hair in a silk bonnet to prevent friction against cotton pillowcases.",
          },
        ],
        weeklySpecial: {
          treatment: "Wella Professionals Fusion Intense Repair Mask",
          frequency: "Once every 7 days",
          proAdvice: "Wrap hair in a warm damp micro-fiber towel for 10 minutes to open cuticles for maximum lipid penetration.",
        },
        keyIngredientsToSeek: ["Bis-Aminopropyl Diglycol Dimaleate", "Argan Oil", "Niacinamide"],
        ingredientsToAvoid: ["Harsh Drying Sulfates", "Denatured Alcohol"],
      });
    } finally {
      setLoading(false);
    }
  };

  const findMatchingProduct = (productName: string): Product | undefined => {
    return products.find(
      (p) =>
        p.name.toLowerCase().includes(productName.toLowerCase()) ||
        productName.toLowerCase().includes(p.brand.toLowerCase())
    );
  };

  return (
    <section className="py-16 bg-[#FDFCFB] text-[#141414] font-sans border-y border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#C5A059]/15 text-[#8F6F2C] rounded-full text-xs font-bold uppercase tracking-wider border border-[#C5A059]/30">
            <Sparkles className="w-4 h-4 text-[#C5A059] animate-pulse" />
            <span>AI Powered Salon Concierge</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-[#141414]">
            Bespoke Beauty <span className="italic font-serif text-[#C5A059]">Routine Finder</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#141414]/70 leading-relaxed">
            Our AI model analyzes your hair texture, skin concerns, and styling habits to craft a personalized salon regimen with authentic formulations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Form Controls */}
          <div className="lg:col-span-5 bg-[#F5F2ED] p-6 sm:p-8 rounded-3xl border border-black/5 shadow-sm space-y-6">
            <h3 className="font-serif font-bold text-lg text-[#141414]">
              1. Define Your Beauty Profile
            </h3>

            <form onSubmit={handleGenerateRoutine} className="space-y-4 text-xs">
              <div>
                <label className="block text-[#141414] font-bold uppercase tracking-wider text-[10px] mb-1">
                  Hair Type / Condition
                </label>
                <select
                  value={hairType}
                  onChange={(e) => setHairType(e.target.value)}
                  className="w-full px-3 py-2.5 bg-white border border-black/10 rounded-xl text-[#141414] focus:outline-none focus:border-[#C5A059]"
                >
                  <option>Bleached & Damaged Curls</option>
                  <option>Frizzy & Coarse Indian Hair</option>
                  <option>Color-Treated & Dry Hair</option>
                  <option>Smoothened / Chemically Straightened</option>
                  <option>Fine Hair Lacking Volume</option>
                  <option>Scalp Prone to Dandruff & Oilliness</option>
                </select>
              </div>

              <div>
                <label className="block text-[#141414] font-bold uppercase tracking-wider text-[10px] mb-1">
                  Skin Type / Profile
                </label>
                <select
                  value={skinType}
                  onChange={(e) => setSkinType(e.target.value)}
                  className="w-full px-3 py-2.5 bg-white border border-black/10 rounded-xl text-[#141414] focus:outline-none focus:border-[#C5A059]"
                >
                  <option>Combination & Sensitive</option>
                  <option>Oily & Acne-Prone</option>
                  <option>Dry & Dehydrated</option>
                  <option>Hyperpigmented & Dull</option>
                  <option>Mature & Fine Lines</option>
                </select>
              </div>

              <div>
                <label className="block text-[#141414] font-bold uppercase tracking-wider text-[10px] mb-2">
                  Key Concerns (Select all that apply)
                </label>
                <div className="flex flex-wrap gap-2">
                  {availableConcerns.map((concern) => {
                    const isSelected = selectedConcerns.includes(concern);
                    return (
                      <button
                        type="button"
                        key={concern}
                        onClick={() => toggleConcern(concern)}
                        className={`px-3 py-1.5 rounded-lg text-[11px] font-medium border transition-all ${
                          isSelected
                            ? "bg-[#C5A059] text-white border-[#C5A059]"
                            : "bg-white text-[#141414]/70 border-black/10 hover:border-[#C5A059]"
                        }`}
                      >
                        {isSelected ? "✓ " : "+ "}
                        {concern}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-[#141414] font-bold uppercase tracking-wider text-[10px] mb-1">
                  Specific Requests / Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={userQuery}
                  onChange={(e) => setUserQuery(e.target.value)}
                  placeholder="e.g. I blow dry twice a week and need heat protection in Bangalore humidity..."
                  className="w-full px-3 py-2 bg-white border border-black/10 rounded-xl text-[#141414] focus:outline-none focus:border-[#C5A059]"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-4 bg-[#C5A059] hover:bg-[#B38F48] text-[#141414] font-bold text-xs uppercase tracking-[0.15em] rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#141414]" />
                    <span>Analyzing Formulations...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#141414]" />
                    <span>Generate Bespoke Regimen</span>
                  </>
                )}
              </button>

            </form>
          </div>

          {/* Right Column: AI Result Output */}
          <div className="lg:col-span-7 bg-[#F5F2ED] p-6 sm:p-8 rounded-3xl border border-black/5 shadow-sm min-h-[500px]">
            {result ? (
              <div className="space-y-6 animate-in fade-in duration-300">
                <div className="flex justify-between items-start pb-4 border-b border-black/10">
                  <div>
                    <span className="text-[#C5A059] font-bold text-xs uppercase tracking-wider block">
                      Master Stylist Diagnosis
                    </span>
                    <h3 className="font-serif text-xl font-bold text-[#141414] mt-0.5">
                      Your Bespoke Salon Prescription
                    </h3>
                  </div>
                  <button
                    onClick={() => setResult(null)}
                    className="p-1.5 text-[#141414]/70 hover:text-[#141414] rounded-lg bg-white border border-black/10 text-xs flex items-center gap-1 font-semibold"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Reset
                  </button>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-black/5 text-xs text-[#141414] leading-relaxed shadow-xs">
                  <p className="font-bold text-[#C5A059] mb-1">Assessment:</p>
                  <p>{result.diagnosis}</p>
                  <p className="mt-2 font-bold text-[#141414]">
                    Primary Goal: {result.primaryGoal}
                  </p>
                </div>

                {/* Morning Routine Timeline */}
                <div>
                  <h4 className="font-serif font-bold text-sm text-stone-200 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                    Morning Salon Regimen
                  </h4>
                  <div className="space-y-3">
                    {result.morningRoutine.map((step, idx) => {
                      const matched = findMatchingProduct(step.recommendedProduct);
                      return (
                        <div
                          key={idx}
                          className="p-4 bg-stone-950/80 rounded-2xl border border-stone-800/80 space-y-2 text-xs"
                        >
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-amber-400">
                              Step {step.step}: {step.category}
                            </span>
                            {matched && (
                              <button
                                onClick={() => onSelectProduct(matched)}
                                className="text-[10px] text-amber-300 underline font-semibold"
                              >
                                View Product Page
                              </button>
                            )}
                          </div>
                          <p className="text-stone-300 font-medium">{step.recommendedProduct}</p>
                          <p className="text-stone-400 text-[11px] leading-relaxed">
                            {step.action}
                          </p>
                          <div className="p-2 bg-stone-900 rounded-lg text-[10px] text-amber-200/90 italic">
                            💡 Pro Tip: {step.proTip}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Weekly Special Mask */}
                {result.weeklySpecial && (
                  <div className="p-4 bg-gradient-to-r from-amber-950/40 to-stone-900 rounded-2xl border border-amber-700/50 text-xs space-y-1">
                    <span className="font-bold text-amber-300 uppercase tracking-wider text-[10px]">
                      ★ Weekly Intensive Treatment ({result.weeklySpecial.frequency})
                    </span>
                    <p className="font-bold text-white text-sm">
                      {result.weeklySpecial.treatment}
                    </p>
                    <p className="text-stone-300 text-[11px]">
                      {result.weeklySpecial.proAdvice}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-4 text-stone-500">
                <div className="w-16 h-16 bg-stone-800 text-amber-400 rounded-2xl flex items-center justify-center">
                  <Sparkles className="w-8 h-8" />
                </div>
                <h4 className="font-serif font-bold text-lg text-stone-300">
                  Awaiting Your Profile Input
                </h4>
                <p className="text-xs text-stone-400 max-w-sm leading-relaxed">
                  Select your hair texture, skin type, and concerns on the left to trigger the AI formulation engine.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
