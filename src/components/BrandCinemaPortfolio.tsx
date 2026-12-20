"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

export interface ShowcaseCard {
  id: string;
  title: string;
  shortLabel: string;
  category: string;
  filterCategory: string;
  duration: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  aspectRatio: "9:16" | "16:9";
}

export const PORTFOLIO_CARDS: ShowcaseCard[] = [
  // Short-Form 9:16 Reels
  {
    id: "work-client-03",
    title: "Adbranzia Brand Campaign #1",
    shortLabel: "Adbranzia Campaign #1",
    category: "Social Media",
    filterCategory: "social-media",
    duration: "1:04",
    description: "High-retention vertical client commercial engineered for social reach.",
    videoUrl: "/videos/Adbranzia%20%231.mp4",
    thumbnailUrl: "/images/thumb-adbranzia-1.jpg",
    aspectRatio: "9:16",
  },
  {
    id: "work-client-04",
    title: "Adbranzia Brand Campaign #2",
    shortLabel: "Adbranzia Campaign #2",
    category: "Promotional",
    filterCategory: "promotional",
    duration: "1:00",
    description: "Dynamic AI-assisted client promo built for conversion and brand impact.",
    videoUrl: "/videos/Adbranzia%20%232%20.mp4.mp4",
    thumbnailUrl: "/images/thumb-adbranzia-2.jpg",
    aspectRatio: "9:16",
  },
  {
    id: "work-08",
    title: "High-Impact Social Video Ad",
    shortLabel: "Social Video Ad",
    category: "Social Media",
    filterCategory: "social-media",
    duration: "0:45",
    description: "Scroll-stopping social creative engineered for viral engagement.",
    videoUrl: "/videos/client-reel-1.mp4",
    thumbnailUrl: "/images/thumb-client-reel-1.jpg",
    aspectRatio: "9:16",
  },
  // Landscape 16:9 Brand Films & Commercials
  {
    id: "work-client-01",
    title: "School AI Commercial — Campaign I",
    shortLabel: "School AI Commercial I",
    category: "Commercial",
    filterCategory: "commercials",
    duration: "1:04",
    description: "AI-crafted educational institution commercial designed for high-trust enrollment.",
    videoUrl: "/videos/School%20AI%20Ad.mp4",
    thumbnailUrl: "/images/thumb-school-ai-ad-1.jpg",
    aspectRatio: "16:9",
  },
  {
    id: "work-client-02",
    title: "School AI Commercial — Campaign II",
    shortLabel: "School AI Commercial II",
    category: "Brand Film",
    filterCategory: "brand-films",
    duration: "1:10",
    description: "Cinematic AI storytelling showcasing modern learning and campus vision.",
    videoUrl: "/videos/School%20AI%20Ad%232.mp4",
    thumbnailUrl: "/images/thumb-school-ai-ad-2.jpg",
    aspectRatio: "16:9",
  },
  {
    id: "work-01",
    title: "Luxury Jewelry Master Commercial",
    shortLabel: "Luxury Jewelry Commercial",
    category: "Brand Film",
    filterCategory: "brand-films",
    duration: "2:15",
    description: "A cinematic journey of elegance and timeless luxury.",
    videoUrl: "/videos/jewelry-brand-ad.mp4",
    thumbnailUrl: "/images/thumb-jewelry-brand-ad.jpg",
    aspectRatio: "16:9",
  },
  {
    id: "work-02",
    title: "Automotive Vision Concept Film",
    shortLabel: "Automotive Vision Film",
    category: "Commercial",
    filterCategory: "commercials",
    duration: "1:48",
    description: "A bold vision for the next generation of mobility.",
    videoUrl: "/videos/brand-reel-1.mp4",
    thumbnailUrl: "/images/thumb-brand-reel-1.jpg",
    aspectRatio: "16:9",
  },
  {
    id: "work-03",
    title: "EdTech & Interactive Digital Academy",
    shortLabel: "EdTech Digital Academy",
    category: "Explainer",
    filterCategory: "explainer",
    duration: "3:10",
    description: "Learning made fun with immersive storytelling.",
    videoUrl: "/videos/educational-1.mp4",
    thumbnailUrl: "/images/thumb-educational-1.jpg",
    aspectRatio: "16:9",
  },
  {
    id: "work-04",
    title: "Kinetic Brand Identity & Logo Reveal",
    shortLabel: "Kinetic Brand Reveal",
    category: "Brand Film",
    filterCategory: "brand-films",
    duration: "1:20",
    description: "Atmospheric brand reveal built for keynotes and venture pitches.",
    videoUrl: "/videos/ai-reel.mp4",
    thumbnailUrl: "/images/thumb-ai-reel.jpg",
    aspectRatio: "16:9",
  },
  {
    id: "work-05",
    title: "2D & 3D Anime Motion Commercial",
    shortLabel: "Anime Motion Commercial",
    category: "Commercial",
    filterCategory: "commercials",
    duration: "1:15",
    description: "Handcrafted keyframes synthesized through neural pipelines.",
    videoUrl: "/videos/2d-animation-1.mp4",
    thumbnailUrl: "/images/thumb-2d-animation-1.jpg",
    aspectRatio: "16:9",
  },
  {
    id: "work-06",
    title: "Scientific Visualization & Exploded Views",
    shortLabel: "Scientific Visualization",
    category: "Explainer",
    filterCategory: "explainer",
    duration: "2:30",
    description: "Precision engineering animation with transparent housing layers.",
    videoUrl: "/videos/educational-2.mp4",
    thumbnailUrl: "/images/thumb-educational-2.jpg",
    aspectRatio: "16:9",
  },
];

const FILTER_PILLS = [
  { id: "all", label: "All" },
  { id: "short-form", label: "Short-Form" },
  { id: "brand-films", label: "Brand Films" },
  { id: "commercials", label: "Commercials" },
  { id: "explainer", label: "Explainer" },
  { id: "promotional", label: "Promotional" },
  { id: "social-media", label: "Social Media" },
];

interface BrandCinemaPortfolioProps {
  isPage?: boolean;
}

export default function BrandCinemaPortfolio({ isPage = false }: BrandCinemaPortfolioProps) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [playingId, setPlayingId] = useState<string | null>(null);

  const filteredCards =
    activeFilter === "all"
      ? PORTFOLIO_CARDS
      : activeFilter === "short-form"
      ? PORTFOLIO_CARDS.filter((item) => item.aspectRatio === "9:16")
      : PORTFOLIO_CARDS.filter((item) => item.filterCategory === activeFilter);

  const shortFormCards = filteredCards.filter((c) => c.aspectRatio === "9:16");
  const landscapeCards = filteredCards.filter((c) => c.aspectRatio === "16:9");

  return (
    <section
      id="our-work"
      className={`relative scroll-mt-24 ${
        isPage ? "py-12 lg:py-16" : "py-20 lg:py-28"
      } bg-[#080a0e] text-white overflow-hidden`}
    >
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-6xl relative z-10">
        {/* Eyebrow matching reference style */}
        <div className="flex items-center gap-3 mb-3">
          <span className="w-5 h-[1px] bg-white/40" />
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#8b95a5]">
            Our Work
          </span>
        </div>

        {/* Bold Heading + Filter Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white">
            Short-Form <span className="text-[#F00016]">&amp; Brand</span> Content
          </h2>

          {/* Clean Minimal Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {FILTER_PILLS.map((pill) => {
              const isActive = activeFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  onClick={() => {
                    setActiveFilter(pill.id);
                    setPlayingId(null);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-white text-black font-semibold"
                      : "bg-[#12151c] border border-white/10 text-[#9aa3b2] hover:text-white hover:border-white/25"
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Short-Form 9:16 Grid (Exact Reference Layout) */}
        {shortFormCards.length > 0 && (
          <div className="mb-14">
            <div className="flex items-center gap-2.5 mb-5">
              <span className="w-3 h-[1px] bg-white/30" />
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#8b95a5]">
                Short-Form Reels (9:16)
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {shortFormCards.map((card) => (
                <ShowcaseVideoCard
                  key={card.id}
                  card={card}
                  isPlaying={playingId === card.id}
                  onPlay={() => setPlayingId(card.id)}
                  onPause={() => {
                    if (playingId === card.id) setPlayingId(null);
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Landscape 16:9 Grid (Matching Reference Card Style) */}
        {landscapeCards.length > 0 && (
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <span className="w-3 h-[1px] bg-white/30" />
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#8b95a5]">
                Brand Films &amp; Commercials (16:9)
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {landscapeCards.map((card) => (
                <ShowcaseVideoCard
                  key={card.id}
                  card={card}
                  isPlaying={playingId === card.id}
                  onPlay={() => setPlayingId(card.id)}
                  onPause={() => {
                    if (playingId === card.id) setPlayingId(null);
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

interface ShowcaseVideoCardProps {
  card: ShowcaseCard;
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
}

function ShowcaseVideoCard({ card, isPlaying, onPlay, onPause }: ShowcaseVideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  const handlePlayClick = () => {
    const vid = videoRef.current;
    if (!vid) return;
    setHasStarted(true);
    vid.play().catch(() => {});
    onPlay();
  };

  // Pause this video if another card starts playing
  if (!isPlaying && videoRef.current && !videoRef.current.paused) {
    videoRef.current.pause();
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="group rounded-xl overflow-hidden bg-[#111318] border border-white/[0.08] hover:border-white/25 transition-colors flex flex-col"
    >
      {/* Video Container */}
      <div
        className={`relative w-full bg-black overflow-hidden ${
          card.aspectRatio === "9:16" ? "aspect-[9/16]" : "aspect-video"
        }`}
      >
        <video
          ref={videoRef}
          src={card.videoUrl}
          poster={card.thumbnailUrl}
          preload="none"
          controls={hasStarted}
          playsInline
          onPlay={onPlay}
          onPause={onPause}
          onEnded={() => {
            onPause();
          }}
          className="w-full h-full object-cover"
        />

        {/* Centered White Circular Play Button Overlay (matches reference screenshot) */}
        {!isPlaying && (
          <button
            type="button"
            onClick={handlePlayClick}
            aria-label={`Play ${card.title}`}
            className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors cursor-pointer"
          >
            <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white text-black flex items-center justify-center shadow-2xl transition-transform duration-200 group-hover:scale-110">
              <Play className="w-6 h-6 fill-black text-black ml-0.5" />
            </span>
          </button>
        )}
      </div>

      {/* Clean Minimal Dark Footer Strip (matches reference screenshot) */}
      <div className="px-4 py-3.5 bg-[#0f1115] border-t border-white/[0.06] flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-white truncate">
          {card.shortLabel}
        </span>
        <span className="text-xs font-mono text-[#7c8594] shrink-0">
          {card.duration}
        </span>
      </div>
    </motion.div>
  );
}
