"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles, X, Maximize2 } from "lucide-react";
import { Button } from "./ui/button";

const POSTERS_DATA = [
  {
    id: 1,
    title: "Cinematic Blockbuster Visual",
    tagline: "Every Brand Is A Blockbuster",
    category: "Theatrical & Key Visual",
    src: "/images/poster-biryani-blockbuster.jpg",
  },
  {
    id: 2,
    title: "AI-Crafted Campaign Visual",
    tagline: "High-Impact Commercials & Social",
    category: "Digital Ad Creatives",
    src: "/images/poster-ai-videos.png",
  },
  {
    id: 3,
    title: "Cyberpunk Digital Persona",
    tagline: "Next-Gen Neural Aesthetics",
    category: "Character & Sci-Fi",
    src: "/images/work-1.png",
  },
  {
    id: 4,
    title: "Luxury Minimalist Reveal",
    tagline: "High-End Product Key Visual",
    category: "Brand Campaign",
    src: "/images/work-3.png",
  },
  {
    id: 5,
    title: "Vibrant Social Media Creative",
    tagline: "Stop-The-Scroll Marketing",
    category: "Social Creative",
    src: "/images/work-4.png",
  },
  {
    id: 6,
    title: "Commercial Product Poster",
    tagline: "Studio Lighting & Motion Ready",
    category: "Promotional Creative",
    src: "/images/work-5.png",
  },
];

export default function PostersShowcase() {
  const [startIndex, setStartIndex] = useState(0);
  const [selectedPoster, setSelectedPoster] = useState<(typeof POSTERS_DATA)[0] | null>(null);

  const prevSlide = () => {
    setStartIndex((prev) => (prev === 0 ? POSTERS_DATA.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setStartIndex((prev) => (prev + 1) % POSTERS_DATA.length);
  };

  // Get 3 visible posters in circular fashion
  const visiblePosters = [
    POSTERS_DATA[startIndex],
    POSTERS_DATA[(startIndex + 1) % POSTERS_DATA.length],
    POSTERS_DATA[(startIndex + 2) % POSTERS_DATA.length],
  ];

  return (
    <section id="posters" className="relative py-20 lg:py-28 bg-[#050505] text-white overflow-hidden">
      {/* 1. Ambient Background Lighting & Red Ribbon Glow */}
      <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-[radial-gradient(circle_at_top_right,rgba(240,0,22,0.3)_0%,rgba(180,0,18,0.08)_50%,transparent_75%)] blur-[90px] pointer-events-none z-0" />
      <div className="absolute -top-10 -right-10 w-96 h-80 opacity-45 pointer-events-none z-0">
        <svg viewBox="0 0 300 240" fill="none" className="w-full h-full">
          <path
            d="M 280 0 C 260 80, 180 140, 220 220 C 240 260, 320 220, 300 120 Z"
            fill="url(#topRibbonRed)"
          />
          <defs>
            <linearGradient id="topRibbonRed" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F00016" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#900" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 2. Left Side Vertical Tagline */}
      <div className="hidden xl:flex absolute left-8 top-1/2 -translate-y-1/2 flex-col gap-1 text-[11px] font-mono tracking-widest text-[#666] uppercase pointer-events-none z-10">
        <span>Ideas.</span>
        <span>Visuals.</span>
        <span className="text-[#F00016]">Impact.</span>
      </div>

      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* =========================================================================
            HEADER: Centered Title, Red Second Line, Subtitle, and Two CTAs
           ========================================================================= */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121212]/90 border border-white/10 text-xs font-mono text-[#ddd] mb-5 shadow-sm backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-[#F00016] animate-pulse" />
            <span>Creative Studio • Powered by AI</span>
          </motion.div>

          {/* Centered Headline with 2nd line in Red */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-4 leading-[1.08]">
            <span className="block text-white">Creative Posters &</span>
            <span className="block text-[#F00016] drop-shadow-[0_0_35px_rgba(240,0,22,0.4)]">
              Brand Identity
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-[#999] max-w-2xl mx-auto leading-relaxed mb-8">
            Cinema-quality promotional creatives, social media key visuals, and marketing posters designed to stop the scroll.
          </p>

          {/* Two Centered Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="px-8 py-6 rounded-full bg-[#F00016] hover:bg-[#D00013] text-white font-semibold text-sm flex items-center gap-2 shadow-xl shadow-[#F00016]/30 hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <Link href="#contact" className="flex items-center gap-2">
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="px-8 py-6 rounded-full border border-white/25 hover:border-white bg-[#0e0e0e]/80 hover:bg-[#141414] text-white font-semibold text-sm shadow-md transition-all cursor-pointer"
            >
              <Link href="#contact">Get a Quote</Link>
            </Button>
          </div>
        </div>

        {/* =========================================================================
            3-CARD POSTER CAROUSEL WITH LEFT/RIGHT ARROWS
           ========================================================================= */}
        <div className="relative max-w-6xl mx-auto">
          {/* Left Arrow Button */}
          <button
            onClick={prevSlide}
            aria-label="Previous Posters"
            className="absolute -left-3 sm:-left-6 lg:-left-7 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#121212]/90 border border-white/20 hover:border-[#F00016] text-white flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all z-20 cursor-pointer backdrop-blur-md"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={nextSlide}
            aria-label="Next Posters"
            className="absolute -right-3 sm:-right-6 lg:-right-7 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#121212]/90 border border-white/20 hover:border-[#F00016] text-white flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all z-20 cursor-pointer backdrop-blur-md"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>

          {/* 3 Posters Grid Display */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 px-2 sm:px-4">
            {visiblePosters.map((poster, idx) => (
              <motion.div
                key={`${poster.id}-${idx}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                onClick={() => setSelectedPoster(poster)}
                className="group relative rounded-2xl overflow-hidden bg-[#0e0e0e] border border-white/10 hover:border-[#F00016]/60 transition-all duration-300 shadow-xl hover:shadow-[0_15px_35px_rgba(240,0,22,0.2)] cursor-pointer flex flex-col"
              >
                {/* Poster Artwork Container */}
                <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden bg-black">
                  <Image
                    src={poster.src}
                    alt={poster.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

                  {/* Top Category Badge */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/10 text-[10px] font-mono text-white tracking-wider">
                      {poster.category}
                    </span>
                  </div>

                  {/* Hover Lightbox Icon */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="w-12 h-12 rounded-full bg-[#F00016] text-white flex items-center justify-center shadow-lg shadow-[#F00016]/40 transform scale-75 group-hover:scale-100 transition-transform">
                      <Maximize2 className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>

                {/* Card Title & Caption */}
                <div className="p-4 sm:p-5 text-left bg-[#0c0c0c] border-t border-white/[0.06] flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#FF334B] transition-colors mb-1 line-clamp-1">
                      {poster.title}
                    </h3>
                    <p className="text-xs text-[#888] line-clamp-1 font-mono">
                      {poster.tagline}
                    </p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-[#666]">
                    <span className="text-[#aaa]">CLICK TO PREVIEW</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#F00016] transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* =========================================================================
            BOTTOM STRIP: Selected Work with Neutral Partner Placeholder Tiles
            (No inflated client claims, No big-brand logos per instructions)
           ========================================================================= */}
        <div className="mt-16 pt-8 border-t border-white/[0.08] max-w-4xl mx-auto text-center">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#777] mb-6">
            Selected Work
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs font-mono text-[#aaa]">
            <div className="px-4 py-2 rounded-xl bg-[#0c0c0c] border border-white/10 hover:border-white/20 transition-colors">
              [ Your Brand Here ]
            </div>
            <div className="px-4 py-2 rounded-xl bg-[#0c0c0c] border border-white/10 hover:border-white/20 transition-colors">
              [ Your Product Here ]
            </div>
            <div className="px-4 py-2 rounded-xl bg-[#0c0c0c] border border-white/10 hover:border-white/20 transition-colors">
              [ Your Campaign Here ]
            </div>
            <div className="px-4 py-2 rounded-xl bg-[#0c0c0c] border border-white/10 hover:border-white/20 transition-colors text-[#777]">
              and more...
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Poster Preview */}
      <AnimatePresence>
        {selectedPoster && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPoster(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-4 md:p-8 backdrop-blur-md"
          >
            <button
              onClick={() => setSelectedPoster(null)}
              className="absolute top-6 right-6 p-2.5 bg-[#141414] rounded-full text-white hover:bg-[#F00016] transition-colors z-50 border border-white/15"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[85vh] w-full rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-black"
            >
              <div className="relative w-full h-[65vh]">
                <Image
                  src={selectedPoster.src}
                  alt={selectedPoster.title}
                  fill
                  className="object-contain"
                />
              </div>
              <div className="p-5 bg-[#0c0c0c] border-t border-white/10 text-left">
                <span className="text-xs font-mono text-[#F00016] uppercase tracking-wider block mb-1">
                  {selectedPoster.category}
                </span>
                <h3 className="text-xl font-bold text-white mb-1">{selectedPoster.title}</h3>
                <p className="text-sm text-[#888] font-mono">{selectedPoster.tagline}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
