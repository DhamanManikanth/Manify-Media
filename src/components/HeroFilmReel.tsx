"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";

export default function HeroFilmReel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // 3D Tilt Physics
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 180 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);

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

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[560px] lg:max-w-[620px] xl:max-w-[680px] aspect-[16/11] flex items-center justify-center select-none perspective-[1200px]"
    >
      {/* 1. Rich Crimson Ambient Back-Glow (Top-Right of Reel) */}
      <motion.div
        animate={{
          opacity: isHovered ? [0.65, 0.85, 0.65] : [0.5, 0.7, 0.5],
          scale: isHovered ? 1.05 : 1,
        }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-12 -right-8 w-[380px] h-[380px] bg-[radial-gradient(circle_at_center,rgba(240,0,22,0.45)_0%,rgba(180,0,18,0.15)_50%,transparent_75%)] blur-[70px] pointer-events-none z-0"
      />

      {/* 2. Secondary Bottom Crimson Rim Glow */}
      <div className="absolute -bottom-10 right-10 w-[300px] h-[260px] bg-[radial-gradient(circle_at_center,rgba(240,0,22,0.25)_0%,transparent_70%)] blur-[60px] pointer-events-none z-0" />

      {/* 3. The 3D Curved 35mm Film Strip Reel Container */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        }}
        className="relative w-full h-full flex items-center justify-center will-change-transform z-10"
      >
        <div className="relative w-full h-full drop-shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
          <Image
            src="/images/film-strip-3d-transparent.png"
            alt="35mm Cinematic Film Strip Reel"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain object-right pointer-events-none select-none transition-transform duration-700 ease-out"
          />

          {/* Interactive Light Gleam Shimmer on Hover */}
          <div
            className={`absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-transparent pointer-events-none rounded-2xl transition-opacity duration-700 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>
      </motion.div>
    </div>
  );
}
