import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { BannerItem } from "../../types";

export const HorizontalBanner: React.FC<{
  banner?: BannerItem;
  imageUrl?: string;
  altText?: string;
  onBannerClick?: (banner: BannerItem) => void;
}> = ({ banner, imageUrl, altText = "Banner", onBannerClick }) => {
  const src = banner?.imageUrl || imageUrl;
  if (!src) return null;

  return (
    <div
      onClick={() => banner && onBannerClick?.(banner)}
      className={`w-full bg-white py-2 sm:py-4 ${banner?.linkValue ? "cursor-pointer group" : ""}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative overflow-hidden rounded-xl">
        <img
          src={src}
          alt={banner?.name || altText}
          className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.01]"
          loading="lazy"
        />
      </div>
    </div>
  );
};

export const TwoColumnBanners: React.FC<{
  banners?: BannerItem[];
  images?: string[];
  onBannerClick?: (banner: BannerItem) => void;
}> = ({ banners, images, onBannerClick }) => {
  const items: Partial<BannerItem>[] =
    banners && banners.length > 0
      ? banners
      : (images || []).map((url, i) => ({ id: `img_${i}`, imageUrl: url, name: `Banner ${i + 1}` }));

  if (items.length === 0) return null;

  return (
    <section className="py-2 sm:py-4 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-2 sm:gap-4 lg:gap-6">
          {items.map((item, idx) => (
            <div
              key={item.id || idx}
              onClick={() => item.imageUrl && onBannerClick?.(item as BannerItem)}
              className="w-full overflow-hidden rounded-xl bg-gray-100 cursor-pointer group relative shadow-sm hover:shadow-md transition-all"
            >
              <img
                src={item.imageUrl}
                alt={item.name || `Offer Banner ${idx + 1}`}
                className="w-full h-auto object-contain group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              {item.linkValue && (
                <div className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] font-bold px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm flex items-center gap-1 pointer-events-none">
                  <span>Explore</span>
                  <ExternalLink className="w-3 h-3" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const BannerCarousel: React.FC<{
  banners?: BannerItem[];
  images?: string[];
  onBannerClick?: (banner: BannerItem) => void;
}> = ({ banners, images, onBannerClick }) => {
  const sliderRef = useRef<HTMLDivElement>(null);

  const items: Partial<BannerItem>[] =
    banners && banners.length > 0
      ? banners
      : (images || []).map((url, i) => ({ id: `carousel_${i}`, imageUrl: url, name: `Campaign ${i + 1}` }));

  if (items.length === 0) return null;

  const slideLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -340, behavior: "smooth" });
    }
  };

  const slideRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 340, behavior: "smooth" });
    }
  };

  return (
    <section className="py-2 sm:py-4 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <button
          onClick={slideLeft}
          className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white/90 shadow-lg border border-gray-200 text-gray-800 hover:bg-white transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={slideRight}
          className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-white/90 shadow-lg border border-gray-200 text-gray-800 hover:bg-white transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div
          ref={sliderRef}
          className="flex overflow-x-auto gap-2 sm:gap-4 snap-x snap-mandatory scrollbar-hide py-2"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {items.map((item, idx) => (
            <div
              key={item.id || idx}
              onClick={() => item.imageUrl && onBannerClick?.(item as BannerItem)}
              className="min-w-[85vw] sm:min-w-[400px] lg:min-w-[480px] snap-start shrink-0 overflow-hidden rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer group relative bg-gray-100"
            >
              <img
                src={item.imageUrl}
                alt={item.name || `Campaign ${idx + 1}`}
                className="w-full h-auto object-contain group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              {item.linkValue && (
                <div className="absolute bottom-3 right-3 bg-black/70 text-white text-[10px] font-bold px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm flex items-center gap-1 pointer-events-none">
                  <span>Explore</span>
                  <ExternalLink className="w-3 h-3" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

