import React, { useState } from "react";
import { Sparkles, SlidersHorizontal, ArrowRight } from "lucide-react";

export const BeforeAfterShowcase: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);

  const cases = [
    {
      id: "c1",
      title: "Olaplex No.3 Disulfide Bond Repair",
      subtitle: "Bleached 3C Curls Snapping Recovery",
      beforeImg: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80",
      afterImg: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80",
      description: "Result after 3 weekly applications of Olaplex No.3 bond builder on severely broken bleached hair."
    },
    {
      id: "c2",
      title: "O3+ European Oxygenated Facial",
      subtitle: "Bridal Glass Skin Glow Protocol",
      beforeImg: "https://images.unsplash.com/photo-1512290900673-70020f18a5f8?auto=format&fit=crop&w=800&q=80",
      afterImg: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80",
      description: "Instant reduction in hyperpigmentation and dullness after 10-step oxygen treatment."
    }
  ];

  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const currentCase = cases[activeCaseIndex];

  return (
    <section className="py-16 bg-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs uppercase font-bold tracking-widest text-amber-800 flex items-center justify-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Proven Salon Results
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-stone-900 mt-1">
            Before & After Transformation Showcase
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 mt-2">
            Drag the interactive divider to witness real salon client transformations using TISFY SHOP authentic formulations.
          </p>
        </div>

        {/* Case Switcher Tabs */}
        <div className="flex justify-center gap-2 mb-8">
          {cases.map((c, i) => (
            <button
              key={c.id}
              onClick={() => setActiveCaseIndex(i)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                activeCaseIndex === i
                  ? "bg-stone-900 text-white shadow-md"
                  : "bg-stone-100 text-stone-700 hover:bg-stone-200"
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>

        {/* Interactive Comparison Slider */}
        <div className="max-w-3xl mx-auto bg-stone-100 rounded-3xl overflow-hidden border border-stone-200/90 shadow-xl relative select-none">
          <div className="relative aspect-4/3 sm:aspect-16/10 overflow-hidden">
            {/* After Image (Background) */}
            <img
              src={currentCase.afterImg}
              alt="After Transformation"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <span className="absolute bottom-4 right-4 bg-stone-900/90 text-amber-300 font-serif font-bold text-xs px-3 py-1 rounded-full border border-amber-400/30">
              AFTER (Salon Grade)
            </span>

            {/* Before Image (Foreground Clipped) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={currentCase.beforeImg}
                alt="Before Transformation"
                className="absolute inset-0 w-full h-full object-cover max-w-none"
                style={{ width: "100%", height: "100%" }}
              />
              <span className="absolute bottom-4 left-4 bg-stone-900/90 text-white font-serif font-bold text-xs px-3 py-1 rounded-full">
                BEFORE (Damaged)
              </span>
            </div>

            {/* Slider Control Line & Thumb */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-2xl"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 bg-stone-900 text-amber-400 rounded-full flex items-center justify-center shadow-2xl border-2 border-white">
                <SlidersHorizontal className="w-4 h-4" />
              </div>
            </div>

            {/* Hidden Input Range for Dragging */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={(e) => setSliderPosition(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
            />
          </div>

          <div className="p-6 bg-white border-t border-stone-200 text-center">
            <h4 className="font-serif font-bold text-stone-900 text-base">
              {currentCase.title}
            </h4>
            <p className="text-xs text-stone-500 max-w-md mx-auto mt-1">
              {currentCase.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
