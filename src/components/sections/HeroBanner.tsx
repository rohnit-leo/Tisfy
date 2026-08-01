import React, { useState, useEffect, useRef } from "react";
import { PageView } from "../../types";

interface HeroBannerProps {
  setActiveView: (view: PageView) => void;
}

const slides = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80",
    badge: "SALE",
    title: "Flat 20% Off on Olaplex",
    cta: "Shop Now",
    align: "left"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1200&q=80",
    badge: "NEW ARRIVAL",
    title: "Discover Dyson Beauty",
    cta: "Explore Collection",
    align: "center"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=1200&q=80",
    badge: "PROFESSIONAL",
    title: "L'Oréal Pro Series",
    cta: "Shop The Brand",
    align: "right"
  }
];

export const HeroBanner: React.FC<HeroBannerProps> = ({ setActiveView }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (sliderRef.current) {
      const scrollWidth = sliderRef.current.scrollWidth;
      const slideWidth = scrollWidth / slides.length;
      sliderRef.current.scrollTo({
        left: slideWidth * currentSlide,
        behavior: 'smooth'
      });
    }
  }, [currentSlide]);

  const handleScroll = () => {
    if (sliderRef.current) {
      const slideWidth = sliderRef.current.scrollWidth / slides.length;
      const newSlide = Math.round(sliderRef.current.scrollLeft / slideWidth);
      if (newSlide !== currentSlide) {
        setCurrentSlide(newSlide);
      }
    }
  };

  return (
    <section className="relative w-full overflow-hidden bg-white group">
      {/* Scrollable Container */}
      <div 
        ref={sliderRef}
        className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide"
        onScroll={handleScroll}
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="w-full flex-shrink-0 snap-center relative aspect-[4/5] sm:aspect-[21/9] lg:aspect-[24/9] bg-[#f5f5f5]">
            <img 
              src={slide.image} 
              alt={slide.title}
              className="w-full h-full object-cover absolute inset-0"
            />
            {/* Overlay */}
            <div className={`absolute inset-0 bg-black/20 flex flex-col justify-center p-6 sm:p-12 lg:p-20 
              ${slide.align === 'left' ? 'items-start text-left' : 
                slide.align === 'center' ? 'items-center text-center' : 
                'items-end text-right'}`}
            >
              <div className="bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase mb-3 sm:mb-4">
                {slide.badge}
              </div>
              <h2 className="text-white text-2xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 leading-tight drop-shadow-md">
                {slide.title}
              </h2>
              <button 
                onClick={() => setActiveView("shop")}
                className="bg-white text-[#141414] px-6 py-2.5 sm:px-8 sm:py-3 text-xs sm:text-sm font-bold uppercase tracking-wide hover:bg-[#C5A059] hover:text-white transition-colors"
              >
                {slide.cta}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Indicators */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              currentSlide === index ? "w-6 h-1.5 bg-white" : "w-1.5 h-1.5 bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};
