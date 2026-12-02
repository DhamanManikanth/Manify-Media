"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Play,
  Megaphone,
  LayoutGrid,
  Star,
  Smartphone,
  Video,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import VideoModal from "./VideoModal";
import { PortfolioVideo } from "@/data/portfolio";

export const PORTFOLIO_CARDS = [
  {
    id: "work-client-01",
    title: "School AI Commercial — Campaign I",
    category: "Commercial",
    filterCategory: "commercials",
    duration: "1:04",
    description: "AI-crafted educational institution commercial designed for high-trust enrollment.",
    videoUrl: "/videos/School%20AI%20Ad.mp4",
    thumbnailUrl: "/images/thumb-school-ai-ad-1.jpg",
    aspectRatio: "16:9" as const,
  },
  {
    id: "work-client-02",
    title: "School AI Commercial — Campaign II",
    category: "Brand Film",
    filterCategory: "brand-films",
    duration: "1:10",
    description: "Cinematic AI storytelling showcasing modern learning and campus vision.",
    videoUrl: "/videos/School%20AI%20Ad%232.mp4",
    thumbnailUrl: "/images/thumb-school-ai-ad-2.jpg",
    aspectRatio: "16:9" as const,
  },
  {
    id: "work-client-03",
    title: "Adbranzia Brand Campaign #1",
    category: "Social Media",
    filterCategory: "social-media",
    duration: "1:04",
    description: "High-retention vertical client commercial engineered for social reach.",
    videoUrl: "/videos/Adbranzia%20%231.mp4",
    thumbnailUrl: "/images/thumb-adbranzia-1.jpg",
    aspectRatio: "9:16" as const,
  },
  {
    id: "work-client-04",
    title: "Adbranzia Brand Campaign #2",
    category: "Promotional",
    filterCategory: "promotional",
    duration: "1:00",
    description: "Dynamic AI-assisted client promo built for conversion and brand impact.",
    videoUrl: "/videos/Adbranzia%20%232%20.mp4.mp4",
    thumbnailUrl: "/images/thumb-adbranzia-2.jpg",
    aspectRatio: "9:16" as const,
  },
  {
    id: "work-01",
    title: "Luxury Jewelry Master Commercial",
    category: "Brand Film",
    filterCategory: "brand-films",
    duration: "2:15",
    description: "A cinematic journey of elegance and timeless luxury.",
    videoUrl: "/videos/jewelry-brand-ad.mp4",
    thumbnailUrl: "/images/thumb-jewelry-brand-ad.jpg",
    aspectRatio: "16:9" as const,
  },
  {
    id: "work-02",
    title: "Automotive Vision Concept Film",
    category: "Commercial",
    filterCategory: "commercials",
    duration: "1:48",
    description: "A bold vision for the next generation of mobility.",
    videoUrl: "/videos/brand-reel-1.mp4",
    thumbnailUrl: "/images/thumb-brand-reel-1.jpg",
    aspectRatio: "16:9" as const,
  },
  {
    id: "work-03",
    title: "EdTech & Interactive Digital Academy",
    category: "Explainer",
    filterCategory: "explainer",
    duration: "3:10",
    description: "Learning made fun with immersive storytelling.",
    videoUrl: "/videos/educational-1.mp4",
    thumbnailUrl: "/images/thumb-educational-1.jpg",
    aspectRatio: "16:9" as const,
  },
  {
    id: "work-04",
    title: "Kinetic Brand Identity & Logo Reveal",
    category: "Brand Film",
    filterCategory: "brand-films",
    duration: "1:20",
    description: "Atmospheric brand reveal built for keynotes and venture pitches.",
    videoUrl: "/videos/ai-reel.mp4",
    thumbnailUrl: "/images/thumb-ai-reel.jpg",
    aspectRatio: "16:9" as const,
  },
  {
    id: "work-05",
    title: "2D & 3D Anime Motion Commercial",
    category: "Commercial",
    filterCategory: "commercials",
    duration: "1:15",
    description: "Handcrafted keyframes synthesized through neural pipelines.",
    videoUrl: "/videos/2d-animation-1.mp4",
    thumbnailUrl: "/images/thumb-2d-animation-1.jpg",
    aspectRatio: "16:9" as const,
  },
  {
    id: "work-06",
    title: "Scientific Visualization & Exploded Views",
    category: "Explainer",
    filterCategory: "explainer",
    duration: "2:30",
    description: "Precision engineering animation with transparent housing layers.",
    videoUrl: "/videos/educational-2.mp4",
    thumbnailUrl: "/images/thumb-educational-2.jpg",
    aspectRatio: "16:9" as const,
  },
  {
    id: "work-07",
    title: "Luxury Minimalist Key Visual",
    category: "Promotional",
    filterCategory: "promotional",
    duration: "1:05",
    description: "Studio lighting and clean aesthetics for luxury product showcases.",
    videoUrl: "/videos/jewelry-brand-ad.mp4",
    thumbnailUrl: "/images/thumb-jewelry-brand-ad.jpg",
    aspectRatio: "16:9" as const,
  },
  {
    id: "work-08",
    title: "High-Impact Social Video Ad",
    category: "Social Media",
    filterCategory: "social-media",
    duration: "0:45",
    description: "Scroll-stopping social creative engineered for viral engagement.",
    videoUrl: "/videos/client-reel-1.mp4",
    thumbnailUrl: "/images/thumb-client-reel-1.jpg",
    aspectRatio: "16:9" as const,
  },
];

const FILTER_PILLS = [
  { id: "all", label: "All", icon: null },
  { id: "brand-films", label: "Brand Films", icon: Play },
  { id: "commercials", label: "Commercials", icon: Megaphone },
  { id: "explainer", label: "Explainer Videos", icon: LayoutGrid },
  { id: "promotional", label: "Promotional", icon: Star },
  { id: "social-media", label: "Social Media", icon: Smartphone },
];

interface BrandCinemaPortfolioProps {
  isPage?: boolean;
}

export default function BrandCinemaPortfolio({ isPage = false }: BrandCinemaPortfolioProps) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [startIndex, setStartIndex] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState<PortfolioVideo | null>(null);

  // Filter items
  const filteredCards =
    activeFilter === "all"
      ? PORTFOLIO_CARDS
      : PORTFOLIO_CARDS.filter((item) => item.filterCategory === activeFilter);

  // Carousel navigation
  const prevSlide = () => {
    setStartIndex((prev) => (prev === 0 ? filteredCards.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setStartIndex((prev) => (prev + 1) % filteredCards.length);
  };

  // Get 3 visible cards
  const visibleCards =
    filteredCards.length <= 3
      ? filteredCards
      : [
          filteredCards[startIndex % filteredCards.length],
          filteredCards[(startIndex + 1) % filteredCards.length],
          filteredCards[(startIndex + 2) % filteredCards.length],
        ];

  return (
    <section
      id="our-work"
      className={`relative ${
        isPage ? "py-12 lg:py-16" : "py-20 lg:py-28"
      } bg-[#050505] text-white overflow-hidden`}
    >
      {/* 1. Top-Left Red Radial Ambient Glow */}
      <div className="absolute -top-32 -left-20 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(240,0,22,0.38)_0%,rgba(180,0,18,0.12)_45%,transparent_75%)] blur-[100px] pointer-events-none z-0" />

      {/* 2. Bottom-Left Curved Red Shape */}
      <div className="absolute -bottom-28 -left-24 w-[550px] h-[450px] bg-[radial-gradient(ellipse_at_bottom_left,rgba(240,0,22,0.25)_0%,rgba(180,0,18,0.08)_50%,transparent_75%)] blur-[95px] pointer-events-none z-0" />
      <div className="absolute -bottom-10 -left-10 w-96 h-48 opacity-45 pointer-events-none z-0">
        <svg viewBox="0 0 350 160" fill="none" className="w-full h-full">
          <path
            d="M-30 160 C 70 85, 160 125, 370 25 L 370 160 Z"
            fill="url(#workBottomRedCurve)"
          />
          <defs>
            <linearGradient id="workBottomRedCurve" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F00016" stopOpacity="0.55" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 3. Right-Side Background Cinema Camera Rig with Red Rim Light */}
      <div className="absolute top-0 right-0 w-[500px] sm:w-[620px] lg:w-[760px] xl:w-[840px] h-[360px] sm:h-[460px] lg:h-[540px] pointer-events-none z-0 opacity-80 lg:opacity-90">
        <div className="relative w-full h-full">
          <Image
            src="/images/cinema-camera-red-rim.jpg"
            alt="Cinema Camera Rig with Red Rim Light"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain object-right-top"
          />
          {/* Fading Gradients to melt seamlessly into dark black */}
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#050505]/45 to-[#050505]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
        </div>
      </div>

      {/* 4. Ambient Red Glow behind the camera */}
      <div className="absolute top-10 right-16 w-[450px] h-[450px] bg-[radial-gradient(circle_at_center,rgba(240,0,22,0.22)_0%,transparent_70%)] blur-[90px] pointer-events-none z-0" />

      {/* =========================================================================
          MAIN CONTENT CONTAINER
         ========================================================================= */}
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Top Status Capsule Pill ("● PORTFOLIO") */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121212]/90 border border-white/10 text-xs font-mono text-[#ddd] mb-5 shadow-sm backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-[#F00016] animate-pulse" />
          <span className="tracking-[0.2em] uppercase font-bold">PORTFOLIO</span>
        </motion.div>

        {/* Headline + Vertical Divider + Subtitle */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 max-w-5xl">
          <div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05]">
              <span className="block text-white">Long-Form</span>
              <span className="block">
                <span className="text-[#F00016]">Brand</span>{" "}
                <span className="text-white">Cinema</span>
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-6 lg:max-w-md pt-2 lg:pt-0">
            <div className="hidden sm:block w-[1px] h-14 bg-white/20 shrink-0" />
            <p className="text-sm sm:text-base text-[#999] leading-relaxed">
              Immersive stories. Powerful visuals.
              <br />
              Built to make your brand unforgettable.
            </p>
          </div>
        </div>

        {/* Filter Pills Row */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-10">
          {FILTER_PILLS.map((pill) => {
            const Icon = pill.icon;
            const isActive = activeFilter === pill.id;

            return (
              <button
                key={pill.id}
                onClick={() => {
                  setActiveFilter(pill.id);
                  setStartIndex(0);
                }}
                className={`px-4 sm:px-4.5 py-2 rounded-full text-xs sm:text-sm font-medium flex items-center gap-2 transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#F00016] text-white border border-[#F00016] shadow-lg shadow-[#F00016]/30 font-semibold"
                    : "bg-[#121212]/90 hover:bg-[#1c1c1c] border border-white/10 text-[#bbb] hover:text-white"
                }`}
              >
                {Icon && (
                  <Icon
                    className={`w-3.5 h-3.5 ${
                      isActive ? "text-white" : "text-[#aaa]"
                    }`}
                  />
                )}
                <span>{pill.label}</span>
              </button>
            );
          })}
        </div>

        {/* =========================================================================
            3-CARD CAROUSEL WITH LEFT / RIGHT ARROWS
           ========================================================================= */}
        <div className="relative max-w-6xl mx-auto">
          {/* Left Arrow Button */}
          {filteredCards.length > 3 && (
            <button
              onClick={prevSlide}
              aria-label="Previous Project"
              className="absolute -left-3 sm:-left-6 lg:-left-7 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#121212]/90 border border-white/20 hover:border-[#F00016] text-white flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all z-20 cursor-pointer backdrop-blur-md"
            >
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>
          )}

          {/* Right Arrow Button */}
          {filteredCards.length > 3 && (
            <button
              onClick={nextSlide}
              aria-label="Next Project"
              className="absolute -right-3 sm:-right-6 lg:-right-7 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#121212]/90 border border-white/20 hover:border-[#F00016] text-white flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all z-20 cursor-pointer backdrop-blur-md"
            >
              <ChevronRight className="w-5 h-5 text-white" />
            </button>
          )}

          {/* 3 Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 px-2 sm:px-4 items-stretch">
            {visibleCards.map((card, idx) => {
              // Middle card highlight condition
              const isMiddle = idx === 1;

              return (
                <motion.div
                  key={`${card.id}-${idx}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  onClick={() => setSelectedVideo(card as PortfolioVideo)}
                  className={`group relative rounded-2xl overflow-hidden bg-[#0c0c0c] transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                    isMiddle
                      ? "border-2 border-[#F00016] shadow-[0_0_35px_rgba(240,0,22,0.35)]"
                      : "border border-white/10 hover:border-white/30 shadow-xl"
                  }`}
                >
                  {/* Top Thumbnail Container */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                    <Image
                      src={card.thumbnailUrl}
                      alt={card.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                    {/* Top-Left Duration Chip */}
                    <div className="absolute top-3 left-3 z-10">
                      <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/10 text-[11px] font-mono text-white flex items-center gap-1.5 shadow-md">
                        <Video className="w-3 h-3 text-white" />
                        <span>{card.duration}</span>
                      </span>
                    </div>

                    {/* Top-Right Category Chip */}
                    <div className="absolute top-3 right-3 z-10">
                      <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/10 text-[11px] font-medium text-white shadow-md">
                        {card.category}
                      </span>
                    </div>

                    {/* Centered Circular Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:border-[#F00016] transition-all">
                        <Play className="w-4 h-4 fill-white text-white ml-0.5 group-hover:fill-[#F00016] group-hover:text-[#F00016] transition-colors" />
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom Meta */}
                  <div className="p-5 text-left bg-[#0c0c0c] border-t border-white/[0.06] flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-white/95 transition-colors mb-1.5 line-clamp-1">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#888] line-clamp-1 mb-4 leading-relaxed">
                        {card.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-[#F00016] transition-colors">
                      <span>Watch Project</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#F00016] transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* =========================================================================
            BOTTOM "VIEW ALL WORK →" ELEMENT (CENTERED WITH THIN LINES)
           ========================================================================= */}
        <div className="mt-14 flex items-center justify-center gap-4 max-w-4xl mx-auto px-4">
          <div className="flex-1 h-[1px] bg-white/15" />
          <Link
            href="#contact"
            className="px-6 py-2.5 rounded-full border border-white/25 hover:border-white text-xs sm:text-sm font-medium text-white flex items-center gap-2 bg-[#0c0c0c]/80 hover:bg-[#141414] transition-all cursor-pointer shadow-md"
          >
            <span>View All Work</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#F00016]" />
          </Link>
          <div className="flex-1 h-[1px] bg-white/15" />
        </div>
      </div>

      {/* Video Lightbox Modal */}
      <VideoModal
        video={selectedVideo}
        isOpen={!!selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />
    </section>
  );
}
