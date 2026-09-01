import React, { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Play, Pause, Volume2, VolumeX, ShoppingBag, Sparkles } from "lucide-react";
import { VideoItem, Product } from "../../types";
import { resolveVideoUrl } from "../../lib/indexedDbStorage";

interface VideoReelsSectionProps {
  videos: VideoItem[];
  products: Product[];
  onSelectProduct?: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
}

export const VideoReelsSection: React.FC<VideoReelsSectionProps> = ({
  videos,
  products,
  onSelectProduct,
  onAddToCart
}) => {
  const activeVideos = videos.filter((v) => v.active !== false);
  const sliderRef = useRef<HTMLDivElement>(null);

  const slideLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -320, behavior: "smooth" });
    }
  };

  const slideRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 320, behavior: "smooth" });
    }
  };

  if (activeVideos.length === 0) return null;

  return (
    <section className="py-10 bg-gradient-to-b from-gray-900 via-gray-950 to-black text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-semibold tracking-wide uppercase mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Beauty In Motion</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Trending Video Reels
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              Watch live salon tutorials, product swatches, and transformation videos.
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2 mt-4 sm:mt-0">
            <button
              onClick={slideLeft}
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors"
              aria-label="Previous reel"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={slideRight}
              className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors"
              aria-label="Next reel"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Reel Slider */}
        <div
          ref={sliderRef}
          className="flex overflow-x-auto gap-4 sm:gap-6 snap-x snap-mandatory scrollbar-hide py-2"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {activeVideos.map((video) => {
            const linkedProduct = products.find((p) => p.id === video.linkedProductId);

            return (
              <VideoCard
                key={video.id}
                video={video}
                linkedProduct={linkedProduct}
                onSelectProduct={onSelectProduct}
                onAddToCart={onAddToCart}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

interface VideoCardProps {
  video: VideoItem;
  linkedProduct?: Product;
  onSelectProduct?: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({
  video,
  linkedProduct,
  onSelectProduct,
  onAddToCart
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoSrc, setVideoSrc] = useState(video.videoUrl);

  useEffect(() => {
    let isMounted = true;
    resolveVideoUrl(video.videoUrl).then((url) => {
      if (isMounted) setVideoSrc(url);
    });
    return () => {
      isMounted = false;
    };
  }, [video.videoUrl]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().catch(console.error);
        setIsPlaying(true);
      }
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="min-w-[260px] sm:min-w-[300px] max-w-[320px] h-[460px] sm:h-[500px] snap-start shrink-0 rounded-2xl overflow-hidden relative group bg-gray-900 border border-gray-800 shadow-xl transition-transform duration-300 hover:-translate-y-1">
      {/* Video Element */}
      <video
        ref={videoRef}
        src={videoSrc}
        poster={video.thumbnailUrl}
        loop
        muted={isMuted}
        playsInline
        className="w-full h-full object-cover cursor-pointer"
        onClick={togglePlay}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Overlay Gradient */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30 pointer-events-none"
      />

      {/* Top Controls & Category Badge */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-600/90 text-white backdrop-blur-md">
          {video.category ? video.category.toUpperCase() : "BEAUTY REEL"}
        </span>

        <button
          onClick={toggleMute}
          className="p-2 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-md transition-colors"
          title={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Play/Pause Overlay Indicator */}
      <button
        onClick={togglePlay}
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
          isPlaying ? "opacity-0 group-hover:opacity-100 bg-black/20" : "opacity-100 bg-black/40"
        }`}
      >
        <div className="p-4 rounded-full bg-rose-600/90 text-white shadow-lg backdrop-blur-sm transform transition-transform group-hover:scale-110">
          {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 fill-current ml-0.5" />}
        </div>
      </button>

      {/* Bottom Info & Linked Product Bar */}
      <div className="absolute bottom-0 inset-x-0 p-4 z-10 flex flex-col justify-end">
        <h3 className="text-sm font-bold text-white line-clamp-2 leading-snug drop-shadow-md mb-3">
          {video.title}
        </h3>

        {linkedProduct && (
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-2.5 flex items-center justify-between gap-2 shadow-lg">
            <div
              className="flex items-center gap-2 flex-1 min-w-0 cursor-pointer"
              onClick={() => onSelectProduct?.(linkedProduct)}
            >
              <img
                src={linkedProduct.image}
                alt={linkedProduct.name}
                className="w-10 h-10 object-cover rounded-lg bg-white border border-gray-200 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-white truncate">
                  {linkedProduct.name}
                </p>
                <p className="text-xs font-bold text-rose-300">
                  ₹{linkedProduct.price.toLocaleString("en-IN")}
                </p>
              </div>
            </div>

            <button
              onClick={() => onAddToCart?.(linkedProduct)}
              className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors flex items-center gap-1 shrink-0 shadow-md"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Shop</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
