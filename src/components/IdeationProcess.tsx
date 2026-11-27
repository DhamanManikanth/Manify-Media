"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { FileText, Lightbulb, Film, Sliders, CheckCircle2 } from "lucide-react";

export const IDEATION_STEPS = [
  {
    num: "01",
    tag: "THE CREATIVE BRIEF",
    title: "Define campaign objectives, target demographics, and high-retention narrative hooks.",
    icon: FileText,
  },
  {
    num: "02",
    tag: "CONCEPT & STORYBOARD",
    title: "Generate rapid AI visual keyframes, stylistic moodboards, and multiple script variations.",
    icon: Lightbulb,
  },
  {
    num: "03",
    tag: "AI VIDEO PRODUCTION",
    title: "Synthesize photorealistic 3D camera moves, fluid physics, and cinematic volumetric lighting.",
    icon: Film,
  },
  {
    num: "04",
    tag: "REVIEW & REFINE",
    title: "Fine-tune pacing, Foley sound effects, color grading, and native multilingual voice dubbing.",
    icon: Sliders,
  },
  {
    num: "05",
    tag: "4K MASTER DELIVERY",
    title: "Export final multi-format 4K deliverables (9:16 vertical & 16:9 landscape) in 48-72 hours.",
    icon: CheckCircle2,
  },
];

interface IdeationProcessProps {
  isPage?: boolean;
}

export default function IdeationProcess({ isPage = false }: IdeationProcessProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 50%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  const lineHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="process"
      className={`relative ${
        isPage ? "py-12 lg:py-16" : "py-20 lg:py-28"
      } bg-[#050505] text-white overflow-hidden`}
    >
      {/* 1. Top-Left Glowing Curved Red Ribbon & Ambient Glow */}
      <div className="absolute -top-32 -left-20 w-[600px] h-[600px] bg-[radial-gradient(circle_at_top_left,rgba(240,0,22,0.32)_0%,rgba(180,0,18,0.1)_45%,transparent_75%)] blur-[100px] pointer-events-none z-0" />
      <div className="absolute -top-10 -left-10 w-96 h-80 opacity-40 pointer-events-none z-0">
        <svg viewBox="0 0 320 240" fill="none" className="w-full h-full">
          <path
            d="M-20 0 C 80 80, 140 140, 320 60 L 320 0 Z"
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

      {/* 2. Bottom-Right Glowing Curved Red Ribbon & Ambient Glow */}
      <div className="absolute -bottom-32 -right-20 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_bottom_right,rgba(240,0,22,0.26)_0%,transparent_70%)] blur-[100px] pointer-events-none z-0" />
      <div className="absolute -bottom-10 -right-10 w-96 h-80 opacity-40 pointer-events-none z-0">
        <svg viewBox="0 0 320 240" fill="none" className="w-full h-full">
          <path
            d="M 340 240 C 240 160, 180 100, 0 180 L 0 240 Z"
            fill="url(#processBottomCurve)"
          />
          <defs>
            <linearGradient id="processBottomCurve" x1="1" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#F00016" stopOpacity="0.5" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 3. Subtle Center Ambient Backlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[550px] bg-[radial-gradient(circle_at_center,rgba(240,0,22,0.06)_0%,transparent_70%)] blur-[120px] pointer-events-none z-0" />

      {/* =========================================================================
          MAIN CONTAINER
         ========================================================================= */}
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Header: Capsule Badge, Headline with "Process" in Red, Subtitle */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121212]/90 border border-white/10 text-xs font-mono text-[#ddd] mb-5 shadow-sm backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-[#F00016] animate-pulse" />
            <span className="tracking-[0.2em] uppercase font-bold text-xs text-[#eaeaea]">
              Our Approach
            </span>
          </motion.div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-4 leading-[1.08]">
            <span className="text-white">Our Ideation </span>
            <span className="text-[#F00016] drop-shadow-[0_0_35px_rgba(240,0,22,0.4)]">
              Process
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#999] max-w-2xl mx-auto leading-relaxed font-normal mb-8">
            A lean, frictionless production sprint engineered to take your brand from raw concept to viral execution in days.
          </p>

          {/* Small glowing white/red dot leading into central timeline spine */}
          <div className="flex flex-col items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-white shadow-[0_0_10px_white,0_0_20px_rgba(240,0,22,0.8)]" />
            <div className="w-[2px] h-10 bg-gradient-to-b from-white via-[#F00016] to-[#F00016] shadow-[0_0_10px_#F00016]" />
          </div>
        </div>

        {/* =========================================================================
            CENTRAL TIMELINE WITH ALTERNATING CARDS
           ========================================================================= */}
        <div ref={containerRef} className="relative max-w-4xl mx-auto">
          {/* Static Background Spine Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-8 w-[2px] -translate-x-1/2 bg-[#1a1a1a] rounded-full" />

          {/* Animated Glowing Red Spine Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-8 w-[2px] -translate-x-1/2 overflow-hidden rounded-full">
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-[#F00016] via-[#FF334B] to-[#F00016] shadow-[0_0_15px_rgba(240,0,22,0.9)]"
            />
          </div>

          {/* Step Items */}
          <div className="space-y-12 sm:space-y-16">
            {IDEATION_STEPS.map((step, idx) => {
              const isEven = idx % 2 === 0;
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.6,
                    delay: 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`relative flex items-center gap-6 md:gap-8 ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  } flex-row`}
                >
                  {/* Content Card (Left on odd, Right on even) */}
                  <div className="w-full md:w-1/2 pl-14 md:pl-0">
                    <div className="relative p-6 sm:p-7 rounded-2xl bg-[#0c0c0c]/90 border border-white/10 hover:border-[#F00016]/50 transition-all duration-300 shadow-2xl backdrop-blur-md group hover:shadow-[0_0_30px_rgba(240,0,22,0.2)]">
                      {/* Top Bar: Tag (Red uppercase) on left, Step 0X on right */}
                      <div className="flex items-center justify-between mb-3.5">
                        <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#F00016]">
                          {step.tag}
                        </span>
                        <span className="text-xs font-mono text-[#888] tracking-wider uppercase">
                          STEP {step.num}
                        </span>
                      </div>

                      {/* Body Description */}
                      <p className="text-sm sm:text-base font-normal text-[#eaeaea] leading-relaxed">
                        {step.title}
                      </p>
                    </div>
                  </div>

                  {/* Central Timeline Circular Node */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#101010] border border-[#F00016] flex items-center justify-center z-20 shadow-[0_0_15px_rgba(240,0,22,0.5)] group-hover:scale-110 group-hover:shadow-[0_0_25px_#F00016] transition-all">
                    <Icon className="w-4 h-4 text-[#F00016]" />
                  </div>

                  {/* Empty Spacer Column for Desktop alternating alignment */}
                  <div className="hidden md:block w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
