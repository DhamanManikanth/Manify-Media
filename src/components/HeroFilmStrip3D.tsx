"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";

export default function HeroFilmStrip3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // 3D Tilt Physics
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 24, stiffness: 160 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  // 35mm film sprocket holes generator
  const renderSprockets = (count = 14) => (
    <div className="flex justify-between items-center w-full px-2 py-1.5 bg-[#0d0d0d] border-y border-white/[0.08]">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="w-2.5 h-3.5 sm:w-3 sm:h-4 rounded-[2px] bg-[#050505] border border-white/10 shrink-0 shadow-inner"
        />
      ))}
    </div>
  );

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[580px] lg:max-w-[640px] xl:max-w-[700px] h-[440px] sm:h-[480px] lg:h-[520px] flex items-center justify-center select-none"
      style={{ perspective: 1200 }}
    >
      {/* 1. Rich Crimson Ambient Back-Glow (Top-Right behind the film curve) */}
      <motion.div
        animate={{
          opacity: isHovered ? [0.65, 0.85, 0.65] : [0.5, 0.68, 0.5],
          scale: isHovered ? 1.05 : 1,
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-16 -right-12 w-[420px] h-[420px] bg-[radial-gradient(circle_at_center,rgba(240,0,22,0.48)_0%,rgba(180,0,18,0.15)_50%,transparent_75%)] blur-[80px] pointer-events-none z-0"
      />

      {/* 2. Secondary Bottom Crimson Rim Glow */}
      <div className="absolute -bottom-10 right-8 w-[320px] h-[280px] bg-[radial-gradient(circle_at_center,rgba(240,0,22,0.25)_0%,transparent_70%)] blur-[65px] pointer-events-none z-0" />

      {/* 3. The 3D Curved 35mm Film Ribbon Visual */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        animate={{
          y: [0, -8, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative w-full h-full flex items-center justify-center z-10"
      >
        {/* Deep Background Film Arc (Looping in from upper right) */}
        <div
          className="absolute -top-4 right-10 w-[380px] sm:w-[440px] h-[160px] rounded-[180px] border-t-[34px] border-r-[28px] border-[#111] opacity-45 pointer-events-none transform -rotate-12 blur-[0.5px]"
          style={{
            boxShadow: "0 -8px 25px rgba(240, 0, 22, 0.35)",
          }}
        />

        {/* MAIN FOREGROUND 35MM FILM STRIP (Curving toward viewer) */}
        <div
          className="relative w-[92%] sm:w-[94%] bg-[#0e0e0e] rounded-2xl overflow-hidden border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.9)] transform rotate-[-4deg] skew-y-[-2deg]"
          style={{
            boxShadow:
              "0 20px 50px rgba(0,0,0,0.95), 0 0 25px rgba(240,0,22,0.35), inset 0 0 15px rgba(0,0,0,0.8)",
          }}
        >
          {/* Glowing Red Rim Light along the bottom/outer film edge */}
          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-[#F00016] to-[#F00016] shadow-[0_0_15px_#F00016,0_0_30px_#F00016] z-30" />
          <div className="absolute inset-y-0 right-0 w-[3px] bg-gradient-to-b from-[#F00016]/40 via-[#F00016] to-[#F00016] shadow-[0_0_15px_#F00016] z-30" />

          {/* Top 35mm Sprocket Rail */}
          {renderSprockets(16)}

          {/* Film Frames Container: 3 Iconic Cinematic Frames */}
          <div className="grid grid-cols-12 gap-2 sm:gap-3 p-2.5 sm:p-3 bg-[#080808] items-center">
            {/* Frame 1: Modern Architectural Building (Grayscale) */}
            <div className="col-span-3 relative h-[180px] sm:h-[220px] lg:h-[250px] rounded-lg overflow-hidden border border-white/10 bg-black shadow-inner group">
              <Image
                src="/images/frame-building-hd.jpg"
                alt="Architectural Building Frame"
                fill
                sizes="(max-width: 768px) 25vw, 15vw"
                className="object-cover grayscale contrast-125 brightness-90 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />
              <div className="absolute top-2 left-2 text-[9px] font-mono text-white/50 tracking-wider">
                01 // EXT
              </div>
            </div>

            {/* Frame 2 (PROMINENT CENTER HERO FRAME): Man Looking at City Skyline */}
            <div className="col-span-6 relative h-[210px] sm:h-[260px] lg:h-[295px] rounded-xl overflow-hidden border-2 border-white/20 bg-black shadow-2xl group">
              <Image
                src="/images/frame-man-skyline-hd.jpg"
                alt="Man Looking at City Skyline"
                fill
                priority
                sizes="(max-width: 768px) 50vw, 30vw"
                className="object-cover grayscale contrast-115 brightness-95 transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Subtle cinematic vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/25 pointer-events-none" />

              {/* Film Timecode & Frame Marker */}
              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-white/70 pointer-events-none">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F00016] animate-pulse" />
                  <span>35MM CINEMA</span>
                </span>
                <span className="text-[#aaa]">FRAME 02</span>
              </div>
            </div>

            {/* Frame 3: Studio Wireless Earbuds Commercial Product Shot */}
            <div className="col-span-3 relative h-[180px] sm:h-[220px] lg:h-[250px] rounded-lg overflow-hidden border border-white/10 bg-[#0c0c0c] shadow-inner group">
              <Image
                src="/images/frame-earbuds-hd.jpg"
                alt="Wireless Earbuds Commercial Shot"
                fill
                sizes="(max-width: 768px) 25vw, 15vw"
                className="object-cover grayscale contrast-120 brightness-100 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />
              <div className="absolute top-2 left-2 text-[9px] font-mono text-white/50 tracking-wider">
                03 // PROD
              </div>
            </div>
          </div>

          {/* Bottom 35mm Sprocket Rail */}
          {renderSprockets(16)}
        </div>

        {/* Lower Film Strip Loop Curve (Sweeping downwards into depth) */}
        <div
          className="absolute -bottom-8 -right-4 w-[280px] sm:w-[340px] h-[110px] rounded-[140px] border-b-[26px] border-r-[22px] border-[#101010] opacity-50 pointer-events-none transform rotate-6"
          style={{
            boxShadow: "0 10px 25px rgba(240, 0, 22, 0.4)",
          }}
        />
      </motion.div>
    </div>
  );
}
