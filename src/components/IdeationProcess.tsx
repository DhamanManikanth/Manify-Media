"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  FileText,
  Lightbulb,
  Film,
  Sliders,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const STEPS = [
  {
    num: "01",
    tag: "The Creative Brief",
    title: "Define campaign objectives, target demographics, and high-retention narrative hooks.",
    icon: FileText,
  },
  {
    num: "02",
    tag: "Concept & Storyboard",
    title: "Generate rapid AI visual keyframes, stylistic moodboards, and multiple script variations.",
    icon: Lightbulb,
  },
  {
    num: "03",
    tag: "AI Video Production",
    title: "Synthesize photorealistic 3D camera moves, fluid physics, and cinematic volumetric lighting.",
    icon: Film,
  },
  {
    num: "04",
    tag: "Review & Refine",
    title: "Fine-tune pacing, Foley sound effects, color grading, and native multilingual voice dubbing.",
    icon: Sliders,
  },
  {
    num: "05",
    tag: "4K Master Delivery",
    title: "Export final multi-format 4K deliverables (9:16 vertical & 16:9 landscape) in 48-72 hours.",
    icon: CheckCircle2,
  },
];

export default function IdeationProcess() {
  return (
    <section
      id="process"
      className="relative py-20 lg:py-28 bg-[#050505] text-white overflow-hidden"
    >
      {/* 1. Top-Left Red Glow & Curved Accent Shape */}
      <div className="absolute -top-32 -left-20 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(240,0,22,0.32)_0%,rgba(180,0,18,0.1)_45%,transparent_75%)] blur-[100px] pointer-events-none z-0" />
      <div className="absolute -top-10 -left-10 w-96 h-56 opacity-40 pointer-events-none z-0">
        <svg viewBox="0 0 350 160" fill="none" className="w-full h-full">
          <path
            d="M-30 0 C 80 80, 160 40, 360 140 L-30 160 Z"
            fill="url(#processTopCurve)"
          />
          <defs>
            <linearGradient id="processTopCurve" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F00016" stopOpacity="0.5" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 2. Bottom-Right Red Glow & Curved Accent Shape */}
      <div className="absolute -bottom-28 -right-20 w-[550px] h-[450px] bg-[radial-gradient(ellipse_at_bottom_right,rgba(240,0,22,0.25)_0%,transparent_70%)] blur-[95px] pointer-events-none z-0" />
      <div className="absolute -bottom-10 -right-10 w-96 h-56 opacity-40 pointer-events-none z-0">
        <svg viewBox="0 0 350 160" fill="none" className="w-full h-full">
          <path
            d="M 0 160 C 180 80, 240 120, 380 20 L 380 160 Z"
            fill="url(#processBottomCurve)"
          />
          <defs>
            <linearGradient id="processBottomCurve" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F00016" stopOpacity="0.45" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* =========================================================================
            HEADER: Centered "Our Process" Pill, Headline, Subtitle
           ========================================================================= */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121212]/90 border border-white/10 text-xs font-semibold text-[#ddd] mb-5 shadow-sm backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-[#F00016] animate-pulse" />
            <span>Our Process</span>
          </motion.div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-4 leading-[1.08]">
            <span className="text-white">Our Ideation </span>
            <span className="text-[#F00016] drop-shadow-[0_0_35px_rgba(240,0,22,0.4)]">
              Process
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#999] max-w-2xl mx-auto leading-relaxed">
            A lean, frictionless production sprint engineered to take your brand from raw concept to viral execution in days.
          </p>
        </div>

        {/* =========================================================================
            PROCESS CARDS GRID: 3 Columns in Row 1, 2 Steps + 1 CTA in Row 2
           ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Steps 01 to 05 */}
          {STEPS.map((step, idx) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group relative rounded-2xl bg-[#0c0c0c]/90 border border-white/10 hover:border-[#F00016]/60 p-6 sm:p-7 flex items-center justify-between gap-5 transition-all duration-300 shadow-xl hover:shadow-[0_0_30px_rgba(240,0,22,0.2)] hover:-translate-y-1"
              >
                {/* Left: Circular Icon with Red Tint */}
                <div className="w-12 h-12 rounded-full bg-[#161616] border border-white/10 group-hover:border-[#F00016]/50 group-hover:bg-[#F00016]/10 flex items-center justify-center shrink-0 transition-colors shadow-inner">
                  <Icon className="w-5 h-5 text-[#F00016]" />
                </div>

                {/* Middle: Step Number, Title, and Description */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-bold text-[#F00016] tracking-wider uppercase">
                      STEP {step.num}
                    </span>
                    <span className="text-white/20 text-xs">•</span>
                    <h3 className="text-base font-bold text-white group-hover:text-white transition-colors truncate">
                      {step.tag}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#888] leading-relaxed line-clamp-2">
                    {step.title}
                  </p>
                </div>

                {/* Right: Small Circular Arrow Button */}
                <div className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center shrink-0 text-[#888] group-hover:text-white group-hover:border-[#F00016] group-hover:bg-[#F00016]/20 transition-all">
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </motion.div>
            );
          })}

          {/* 6th Card: Red "Start Your Project" CTA Card in Empty Slot */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 5 * 0.08 }}
            className="group relative rounded-2xl bg-gradient-to-br from-[#F00016] to-[#B80011] p-6 sm:p-7 flex items-center justify-between gap-5 transition-all duration-300 shadow-xl shadow-[#F00016]/25 hover:shadow-[0_0_35px_rgba(240,0,22,0.45)] hover:-translate-y-1 cursor-pointer text-white"
          >
            <Link
              href="#contact"
              className="absolute inset-0 z-10"
              aria-label="Start Your Project"
            />

            {/* Left: Circular Translucent Icon */}
            <div className="w-12 h-12 rounded-full bg-white/20 border border-white/30 flex items-center justify-center shrink-0 shadow-inner">
              <Sparkles className="w-5 h-5 text-white" />
            </div>

            {/* Middle: CTA Content */}
            <div className="flex-1 min-w-0">
              <span className="text-[11px] font-bold text-white/80 tracking-wider uppercase block mb-1">
                READY TO SCALE?
              </span>
              <h3 className="text-base sm:text-lg font-black text-white leading-snug truncate">
                Start Your Project
              </h3>
              <p className="text-xs text-white/85 line-clamp-1 mt-0.5">
                Let&apos;s craft cinema-grade AI visuals together.
              </p>
            </div>

            {/* Right: Solid Circular Arrow Button */}
            <div className="w-9 h-9 rounded-full bg-white text-[#F00016] flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform">
              <ArrowRight className="w-4 h-4 text-[#F00016]" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
