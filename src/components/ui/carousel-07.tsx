"use client";

import * as React from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  type PanInfo,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { 
  AltArrowLeftBoldDuotoneIcon, 
  AltArrowRightBoldDuotoneIcon, 
  PlayBoldDuotoneIcon, 
  CloseCircleBoldDuotoneIcon, 
  VideoFrameBoldDuotoneIcon 
} from "@solar-icons/react";
import { SolarMotionIcon } from "@/components/ui/SolarMotionIcon";

export interface Slide {
  image: string;
  title: string;
  description: string;
  badge: string;
  youtubeId?: string;
  youtubeUrl?: string;
}

const DEFAULT_YOUTUBE_VIDEOS = [
  "L_LUpnjgPso",
  "EngW7tLk63c",
  "9bZkp7q19f0",
  "jNQXAC9IVRw",
  "tgbNymZ7vqY",
];

function extractYouTubeId(idOrUrl?: string, fallbackIndex = 0): string {
  if (!idOrUrl) {
    return DEFAULT_YOUTUBE_VIDEOS[fallbackIndex % DEFAULT_YOUTUBE_VIDEOS.length];
  }
  const trimmed = idOrUrl.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }
  const match = trimmed.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/
  );
  return match ? match[1] : DEFAULT_YOUTUBE_VIDEOS[fallbackIndex % DEFAULT_YOUTUBE_VIDEOS.length];
}

const defaultSlides: Slide[] = [
  {
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    title: "Creative Fatigue & Ad Burnout",
    description: "Unoptimized media buying spikes CPMs without pipeline. Solution: Modular hook variations and continuous creative refreshes.",
    badge: "Friction 01",
    youtubeId: "L_LUpnjgPso",
  },
  {
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
    title: "Siloed Media vs Production",
    description: "Disconnected teams waste spend on mismatched creative. Solution: Synchronized direct-response video production & algorithmic media management.",
    badge: "Friction 02",
    youtubeId: "EngW7tLk63c",
  },
  {
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
    title: "Opaque Attribution & Reporting",
    description: "Vanity metrics obscure actual Customer Acquisition Cost. Solution: Unified ROAS dashboard with server-side Conversion API tracking.",
    badge: "Friction 03",
    youtubeId: "9bZkp7q19f0",
  },
  {
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop",
    title: "High Production Friction",
    description: "Lengthy production cycles miss key viral trends. Solution: Rapid 14-day sprint cycles with pre-vetted direct-response script frameworks.",
    badge: "Friction 04",
    youtubeId: "jNQXAC9IVRw",
  },
];

interface CarouselConfig {
  distanceDivisor: number;
  velocityDivisor: number;
  sensitivity: number;
  xMultiplier: number;
  yMultiplier: number;
  rotationMultiplier: number;
  scaleReduction: number;
}

const getCarouselConfig = (width: number): CarouselConfig => {
  if (width < 640) {
    return {
      distanceDivisor: 120,
      velocityDivisor: 500,
      sensitivity: 180,
      xMultiplier: 90,
      yMultiplier: 20,
      rotationMultiplier: 8,
      scaleReduction: 0.06,
    };
  }
  if (width < 1024) {
    return {
      distanceDivisor: 150,
      velocityDivisor: 600,
      sensitivity: 220,
      xMultiplier: 120,
      yMultiplier: 25,
      rotationMultiplier: 10,
      scaleReduction: 0.07,
    };
  }
  return {
    distanceDivisor: 200,
    velocityDivisor: 800,
    sensitivity: 300,
    xMultiplier: 150,
    yMultiplier: 30,
    rotationMultiplier: 12,
    scaleReduction: 0.08,
  };
};

function CarouselItem({
  slide,
  index,
  currentIndex,
  dragX,
  config,
}: {
  slide: Slide;
  index: number;
  currentIndex: number;
  dragX: MotionValue<number>;
  config: CarouselConfig;
}) {
  const [isPlaying, setIsPlaying] = React.useState(false);
  const position = index - currentIndex;

  // Auto pause video when slide is navigated away from focus
  React.useEffect(() => {
    if (position !== 0) {
      setIsPlaying(false);
    }
  }, [position]);

  const youtubeVideoId = extractYouTubeId(
    slide.youtubeId || slide.youtubeUrl,
    index
  );

  const x = useTransform(dragX, (latestX) => {
    const dragOffset = latestX / config.distanceDivisor;
    return (position + dragOffset) * config.xMultiplier;
  });

  const y = useTransform(dragX, (latestX) => {
    const dragOffset = latestX / config.distanceDivisor;
    const effectivePosition = Math.abs(position + dragOffset);
    return effectivePosition * config.yMultiplier;
  });

  const rotate = useTransform(dragX, (latestX) => {
    const dragOffset = latestX / config.distanceDivisor;
    return (position + dragOffset) * config.rotationMultiplier;
  });

  const scale = useTransform(dragX, (latestX) => {
    const dragOffset = latestX / config.distanceDivisor;
    const effectivePosition = Math.abs(position + dragOffset);
    return 1 - effectivePosition * config.scaleReduction;
  });

  const zIndex = useTransform(dragX, (latestX) => {
    const dragOffset = latestX / config.distanceDivisor;
    const effectivePosition = Math.abs(position + dragOffset);
    return Math.round(100 - effectivePosition * 10);
  });

  const opacity = useTransform(dragX, (latestX) => {
    const dragOffset = latestX / config.distanceDivisor;
    const effectivePosition = Math.abs(position + dragOffset);
    return effectivePosition > 3 ? 0 : 1;
  });

  return (
    <motion.div
      style={{
        x,
        y,
        rotate,
        scale,
        zIndex,
        opacity,
      }}
      className="absolute top-0 flex h-[360px] w-[260px] sm:h-[420px] sm:w-[300px] md:h-[460px] md:w-[320px] origin-bottom flex-col justify-between overflow-hidden rounded-2xl border border-[#FE5000]/30 bg-slate-900/95 p-6 shadow-2xl backdrop-blur-md transition-shadow hover:shadow-[0_0_35px_rgba(254,80,0,0.25)] select-none cursor-grab active:cursor-grabbing group/card"
    >
      {/* Video Overlay or Image Background */}
      {isPlaying ? (
        <div className="absolute inset-0 z-30 bg-black rounded-2xl overflow-hidden flex flex-col">
          {/* Close video button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsPlaying(false);
            }}
            className="absolute top-3 right-3 z-40 p-1.5 rounded-full bg-black/80 text-white border border-white/20 hover:bg-[#FE5000] hover:text-black transition-all shadow-md active:scale-95 cursor-pointer"
            title="Close Video"
            aria-label="Close embedded video"
          >
            <SolarMotionIcon icon={CloseCircleBoldDuotoneIcon} size={16} />
          </button>
          
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeVideoId}?autoplay=1&rel=0&enablejsapi=1`}
            title={slide.title}
            className="h-full w-full rounded-2xl border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      ) : (
        <>
          <div className="absolute inset-0 -z-10">
            <img
              src={slide.image}
              alt={slide.title}
              className="h-full w-full object-cover opacity-40 group-hover/card:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-transparent" />
          </div>

          <div className="flex justify-between items-start z-10">
            <Badge variant="outline" className="border-[#FE5000]/50 bg-[#FE5000]/20 text-white font-mono text-xs">
              {slide.badge}
            </Badge>

            {/* Direct Play Video Button Badge */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsPlaying(true);
              }}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FE5000] hover:bg-white text-black font-bold text-xs transition-all shadow-[0_0_15px_rgba(254,80,0,0.5)] transform hover:scale-105 active:scale-95 cursor-pointer"
              title="Play YouTube Video"
            >
              <SolarMotionIcon icon={PlayBoldDuotoneIcon} size={14} className="text-black shrink-0" />
              <span>Play Video</span>
            </button>
          </div>

          {/* Central Play Trigger Icon Overlay */}
          <div 
            onClick={(e) => {
              e.stopPropagation();
              setIsPlaying(true);
            }}
            className="my-auto flex flex-col items-center justify-center cursor-pointer group/play py-4"
          >
            <div className="w-14 h-14 rounded-full bg-[#FE5000]/90 border-2 border-white/80 flex items-center justify-center shadow-[0_0_25px_rgba(254,80,0,0.6)] group-hover/play:scale-110 group-hover/play:bg-[#FE5000] transition-all">
              <SolarMotionIcon icon={PlayBoldDuotoneIcon} size={24} className="text-black translate-x-0.5" motionVariant="pulse" />
            </div>
            <span className="mt-2 text-[11px] font-mono font-bold text-white/90 group-hover/play:text-[#FE5000] transition-colors flex items-center gap-1">
              <SolarMotionIcon icon={VideoFrameBoldDuotoneIcon} size={14} className="text-red-500" /> Watch Demo Reel
            </span>
          </div>

          <div className="space-y-2 z-10 mt-auto">
            <h3 className="text-lg sm:text-xl font-bold text-white font-exo leading-tight">{slide.title}</h3>
            <p className="text-xs sm:text-sm text-slate-300 line-clamp-3 leading-relaxed">{slide.description}</p>
          </div>
        </>
      )}
    </motion.div>
  );
}

export interface Carousel07Props {
  slides?: Slide[];
  className?: string;
}

export function Carousel07({ slides = defaultSlides, className }: Carousel07Props) {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [containerWidth, setContainerWidth] = React.useState(1024);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const dragX = useMotionValue(0);

  React.useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const config = getCarouselConfig(containerWidth);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const offset = info.offset.x;
    const velocity = info.velocity.x;

    if (Math.abs(offset) > config.sensitivity || Math.abs(velocity) > config.velocityDivisor) {
      if (offset < 0 && currentIndex < slides.length - 1) {
        setCurrentIndex((prev) => prev + 1);
      } else if (offset > 0 && currentIndex > 0) {
        setCurrentIndex((prev) => prev - 1);
      }
    }

    animate(dragX, 0, { type: "spring", stiffness: 300, damping: 30 });
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn("relative flex w-full flex-col items-center justify-center py-8 overflow-hidden", className)}
    >
      <motion.div
        className="relative flex h-[380px] sm:h-[440px] md:h-[480px] w-full items-center justify-center"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        onDrag={(_, info) => dragX.set(info.offset.x)}
        onDragEnd={handleDragEnd}
      >
        {slides.map((slide, index) => (
          <CarouselItem
            key={index}
            slide={slide}
            index={index}
            currentIndex={currentIndex}
            dragX={dragX}
            config={config}
          />
        ))}
      </motion.div>

      {/* Navigation & Controls */}
      <div className="mt-6 flex items-center gap-4 z-20">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="p-2.5 rounded-full bg-slate-900/80 border border-slate-700 text-white hover:border-[#FE5000] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
          aria-label="Previous Slide"
        >
          <SolarMotionIcon icon={AltArrowLeftBoldDuotoneIcon} size={20} />
        </button>

        <div className="flex gap-1.5">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={cn(
                "h-2 rounded-full transition-all duration-300 cursor-pointer",
                currentIndex === idx
                  ? "w-8 bg-[#FE5000]"
                  : "w-2 bg-slate-700 hover:bg-slate-500"
              )}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          disabled={currentIndex === slides.length - 1}
          className="p-2.5 rounded-full bg-slate-900/80 border border-slate-700 text-white hover:border-[#FE5000] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
          aria-label="Next Slide"
        >
          <SolarMotionIcon icon={AltArrowRightBoldDuotoneIcon} size={20} />
        </button>
      </div>
    </div>
  );
}

export default Carousel07;
