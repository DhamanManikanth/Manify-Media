"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "./ui/button";
import HeadlineDigitalReveal from "./HeadlineDigitalReveal";
import HeroFilmStrip3D from "./HeroFilmStrip3D";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen pt-28 pb-12 lg:pt-36 lg:pb-16 flex flex-col justify-between bg-[#050505] text-white overflow-hidden"
    >
      {/* 1. Top-Right Vivid Crimson Ambient Back-Glow */}
      <div className="absolute -top-32 -right-28 w-[650px] h-[650px] bg-[radial-gradient(circle_at_center,rgba(240,0,22,0.42)_0%,rgba(180,0,18,0.14)_45%,transparent_75%)] blur-[95px] pointer-events-none z-0" />

      {/* 2. Bottom-Left Curved Red Shape & Ambient Wave Glow */}
      <div className="absolute -bottom-24 -left-20 w-[550px] h-[450px] bg-[radial-gradient(ellipse_at_bottom_left,rgba(240,0,22,0.25)_0%,rgba(180,0,18,0.08)_50%,transparent_75%)] blur-[100px] pointer-events-none z-0" />
      <div className="absolute -bottom-6 -left-6 w-88 h-40 opacity-40 pointer-events-none z-0">
        <svg viewBox="0 0 340 150" fill="none" className="w-full h-full">
          <path
            d="M-30 150 C 60 75, 150 115, 360 15 L 360 150 Z"
            fill="url(#curvedRedShape)"
          />
          <defs>
            <linearGradient id="curvedRedShape" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F00016" stopOpacity="0.5" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 3. Main Split Hero Container */}
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* =========================================================================
              LEFT COLUMN: Brand Positioning, Headline, CTAs, and Stats
             ========================================================================= */}
          <div className="lg:col-span-7 xl:col-span-7 flex flex-col items-start text-left">
            {/* Top Status Capsule Pill ("AI Creative Production Studio" with red dot) */}
            <motion.div
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121212]/90 border border-white/10 text-xs font-mono text-[#ddd] mb-6 shadow-sm backdrop-blur-md"
            >
              <span className="w-2 h-2 rounded-full bg-[#F00016] animate-pulse" />
              <span className="tracking-wide">AI Creative Production Studio</span>
            </motion.div>

            {/* Left-Aligned Headline */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="mb-5 w-full"
            >
              <HeadlineDigitalReveal />
            </motion.div>

            {/* Subtitle Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
              className="text-base sm:text-lg text-[#999] max-w-xl leading-relaxed mb-8 font-normal"
            >
              We engineer photorealistic digital animations and cinematic product reveals that slash production timelines and costs for ambitious brands.
            </motion.p>

            {/* Action Buttons: Solid Red Pill + Circular Play Button */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
              className="flex flex-wrap items-center gap-5 sm:gap-6 mb-12 lg:mb-14"
            >
              {/* Primary CTA: Get a Quote */}
              <Button
                asChild
                size="lg"
                className="px-8 py-6 rounded-full bg-[#F00016] hover:bg-[#D00013] text-white font-semibold text-sm sm:text-base flex items-center gap-2 shadow-xl shadow-[#F00016]/30 hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <Link href="#contact" className="flex items-center gap-2">
                  <span>Get a Quote</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>

              {/* Secondary CTA: Circular Play Button with "See our work" */}
              <Link
                href="#client-work"
                className="inline-flex items-center gap-3 group text-white hover:text-[#F00016] transition-colors cursor-pointer"
              >
                <div className="w-12 h-12 rounded-full border border-white/20 bg-black/60 backdrop-blur-md flex items-center justify-center group-hover:border-[#F00016] group-hover:bg-[#F00016]/10 transition-all shadow-md">
                  <Play className="w-4 h-4 fill-white text-white ml-0.5 group-hover:fill-[#F00016] group-hover:text-[#F00016] transition-colors" />
                </div>
                <span className="text-sm sm:text-base font-medium">See our work</span>
              </Link>
            </motion.div>

            {/* Production Stats Row: Honest verified studio metrics */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
              className="flex items-center gap-6 sm:gap-8 pt-2"
            >
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">5+</div>
                <div className="text-xs text-[#777] font-medium mt-1">Projects Delivered</div>
              </div>
              <div className="w-[1px] h-10 bg-white/10" />
              <div>
                <div className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">AI-Powered</div>
                <div className="text-xs text-[#777] font-medium mt-1">Production</div>
              </div>
              <div className="w-[1px] h-10 bg-white/10" />
              <div>
                <div className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">Fast</div>
                <div className="text-xs text-[#777] font-medium mt-1">Turnaround</div>
              </div>
            </motion.div>
          </div>

          {/* =========================================================================
              RIGHT COLUMN: The 3D Curved 35mm Film Strip Reel
             ========================================================================= */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: 25 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="lg:col-span-5 xl:col-span-5 flex justify-center lg:justify-end relative w-full"
          >
            <HeroFilmStrip3D />
          </motion.div>
        </div>
      </div>

      {/* 4. Bottom "Scroll to explore" with Small Mouse Icon (Centered) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="flex flex-col items-center justify-center pt-6 pb-2 text-center z-10 pointer-events-none"
      >
        <span className="text-[11px] text-[#777] tracking-wider mb-2 font-mono">
          Scroll to explore
        </span>
        <div className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1.5 shadow-sm">
          <motion.div
            animate={{ y: [0, 8, 0], opacity: [0.9, 0.2, 0.9] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-1.5 rounded-full bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
}
