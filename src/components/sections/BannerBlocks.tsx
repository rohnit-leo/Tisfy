import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const HorizontalBanner = ({ imageUrl, altText = "Banner" }: { imageUrl: string; altText?: string }) => (
  <div className="w-full bg-white py-2 sm:py-4">
    <img src={imageUrl} alt={altText} className="w-full h-auto object-contain" loading="lazy" />
  </div>
);

export const TwoColumnBanners = ({ images }: { images: string[] }) => (
  <section className="py-2 sm:py-4 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-2 sm:gap-4 lg:gap-6">
        {images.map((url, idx) => (
          <div key={idx} className="w-full overflow-hidden rounded-lg">
            <img 
              src={url} 
              alt={`Offer Banner ${idx + 1}`} 
              className="w-full h-auto object-contain hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const BannerCarousel = ({ images }: { images: string[] }) => {
  const sliderRef = useRef<HTMLDivElement>(null);

  const slideLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const slideRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  return (
    <section className="py-2 sm:py-4 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <button
          onClick={slideLeft}
          className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white/80 shadow-md border border-gray-200 text-gray-800 hover:bg-white transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={slideRight}
          className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white/80 shadow-md border border-gray-200 text-gray-800 hover:bg-white transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
        
        <div
          ref={sliderRef}
          className="flex overflow-x-auto gap-2 sm:gap-4 snap-x snap-mandatory scrollbar-hide py-2"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {images.map((url, idx) => (
            <div key={idx} className="min-w-[85vw] sm:min-w-[400px] lg:min-w-[480px] snap-start shrink-0 overflow-hidden rounded-lg shadow-sm">
              <img
                src={url}
                alt={`Campaign ${idx + 1}`}
                className="w-full h-auto object-contain hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
