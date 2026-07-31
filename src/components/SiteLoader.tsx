import React, { useEffect, useState } from "react";
import { Sparkles, ShieldCheck } from "lucide-react";

interface SiteLoaderProps {
  onComplete?: () => void;
}

export const SiteLoader: React.FC<SiteLoaderProps> = ({ onComplete }) => {
  const [fading, setFading] = useState(false);
  const [progress, setProgress] = useState(15);

  useEffect(() => {
    const timer1 = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer1);
          return 100;
        }
        return prev + Math.floor(Math.random() * 25) + 15;
      });
    }, 120);

    const timer2 = setTimeout(() => {
      setFading(true);
      setTimeout(() => {
        if (onComplete) onComplete();
      }, 400);
    }, 1400);

    return () => {
      clearInterval(timer1);
      clearTimeout(timer2);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 bg-[#FDFCFB] flex flex-col items-center justify-center p-6 transition-opacity duration-500 font-sans ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Background Soft Glow Rings */}
      <div className="absolute w-72 h-72 rounded-full bg-[#C5A059]/10 blur-3xl pointer-events-none animate-pulse"></div>

      <div className="relative flex flex-col items-center text-center max-w-sm space-y-6">
        {/* Animated Brand Logo Container */}
        <div className="relative">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-white shadow-xl border border-black/5 p-4 flex items-center justify-center transform transition-transform duration-700 hover:scale-105">
            <img
              src="https://kwrv4maomvrojc0c.public.blob.vercel-storage.com/IMG_3161.PNG"
              alt="Tisfy Shop Logo"
              className="w-full h-full object-contain animate-fade-in"
            />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-[#C5A059] text-white p-1.5 rounded-full shadow-md">
            <Sparkles className="w-4 h-4" />
          </div>
        </div>

        {/* Brand Editorial Title */}
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-serif font-black italic tracking-tight text-[#141414] uppercase">
            Tisfy Shop
          </h2>
          <p className="text-[11px] font-bold tracking-[0.25em] text-[#C5A059] uppercase">
            Exclusive Salon Care
          </p>
        </div>

        {/* Loading Progress Bar */}
        <div className="w-48 sm:w-56 space-y-2">
          <div className="w-full h-1 bg-black/5 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#C5A059] via-[#D4B475] to-[#C5A059] transition-all duration-300 rounded-full"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="flex justify-between items-center text-[10px] uppercase tracking-wider text-[#141414]/50 font-semibold">
            <span>Preparing Collections</span>
            <span>{progress}%</span>
          </div>
        </div>

        {/* Authenticity Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F5F2ED] rounded-full border border-black/5 text-[10px] font-bold text-[#141414]/70 uppercase tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>100% Authentic Import Guarantee</span>
        </div>
      </div>
    </div>
  );
};
