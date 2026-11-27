"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import Image from "next/image";
import { Play, Pause, ArrowLeft, ArrowRight } from "lucide-react";
import VideoModal from "./VideoModal";
import { PortfolioVideo } from "@/data/portfolio";

// =========================================================================
// SAMPLE WORK STACKING SLIDES DATA
// =========================================================================
export const CLIENT_PROJECTS = [
  {
    id: "client-01",
    client: "Sample #1",
    category: "3D PRODUCT ANIMATION & REVEAL",
    description:
      "Replaced a high-cost physical studio film shoot with hyper-realistic CGI digital reveals, showcasing intricate diamond micro-refractions.",
    badge: "SAMPLE #1",
    aspectRatio: "16:9",
    videoUrl: "/videos/jewelry-brand-ad.mp4",
    thumbnailUrl: "/images/thumb-jewelry-brand-ad.jpg",
    tags: ["#3D Cinema", "#Product Animation"],
  },
  {
    id: "client-02",
    client: "Sample #2",
    category: "AI AVATAR & DIGITAL PRESENTER",
    description:
      "High-retention digital human spokesperson with realistic micro-expressions and synchronized multi-lingual articulation, engineered for conversion.",
    badge: "SAMPLE #2",
    aspectRatio: "9:16",
    videoUrl: "/videos/avatar-ai-reel.mp4",
    thumbnailUrl: "/images/thumb-avatar-ai-reel.jpg",
    tags: ["#Digital Avatar", "#AI Presenter"],
  },
  {
    id: "client-03",
    client: "Sample #3",
    category: "DIGITAL MACRO GEAR REVEAL",
    description:
      "Exploded-view mechanical movement animation highlighting sapphire crystal casing and internal caliber gears without disassembling physical prototypes.",
    badge: "SAMPLE #3",
    aspectRatio: "9:16",
    videoUrl: "/videos/client-reel-2.mp4",
    thumbnailUrl: "/images/thumb-client-reel-2.jpg",
    tags: ["#Macro Optics", "#Exploded View"],
  },
  {
    id: "client-04",
    client: "Sample #4",
    category: "CINEMATIC AI COMMERCIAL FILM",
    description:
      "Synthesized cinematic mountain switchbacks and volumetric golden hour lighting, providing multi-format ad assets in days instead of months.",
    badge: "SAMPLE #4",
    aspectRatio: "16:9",
    videoUrl: "/videos/brand-reel-1.mp4",
    thumbnailUrl: "/images/thumb-brand-reel-1.jpg",
    tags: ["#Commercial Film", "#Cinematic AI"],
  },
];

export default function ClientWorkStack() {
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeModalVideo, setActiveModalVideo] = useState<PortfolioVideo | null>(null);
  const [currentlyPlayingId, setCurrentlyPlayingId] = useState<string | null>(null);

  // Bind scroll directly to the cards container for stacking
  const { scrollYProgress } = useScroll({
    target: cardsContainerRef,
    offset: ["start start", "end end"],
  });

  const navigateToCard = (targetIndex: number) => {
    if (targetIndex >= 0 && targetIndex < CLIENT_PROJECTS.length) {
      const el = cardRefs.current[targetIndex];
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  };

  return (
    <section id="client-work" className="relative bg-[#050505] text-white overflow-hidden">
      {/* 1. Ambient Background Lighting & Red Ribbon Shapes */}
      <div className="absolute top-0 left-0 w-[550px] h-[450px] bg-[radial-gradient(circle_at_top_left,rgba(240,0,22,0.3)_0%,rgba(180,0,18,0.08)_50%,transparent_75%)] blur-[95px] pointer-events-none z-0" />
      <div className="absolute top-0 left-0 w-96 h-80 opacity-40 pointer-events-none z-0">
        <svg viewBox="0 0 320 240" fill="none" className="w-full h-full">
          <path
            d="M-30 0 C 80 80, 140 140, 320 60 L 320 0 Z"
            fill="url(#sampleTopCurve)"
          />
          <defs>
            <linearGradient id="sampleTopCurve" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F00016" stopOpacity="0.5" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="absolute bottom-0 right-0 w-[550px] h-[450px] bg-[radial-gradient(ellipse_at_bottom_right,rgba(240,0,22,0.25)_0%,transparent_70%)] blur-[95px] pointer-events-none z-0" />
      <div className="absolute bottom-0 right-0 w-96 h-80 opacity-40 pointer-events-none z-0">
        <svg viewBox="0 0 320 240" fill="none" className="w-full h-full">
          <path
            d="M 340 240 C 240 160, 180 100, 0 180 L 0 240 Z"
            fill="url(#sampleBottomCurve)"
          />
          <defs>
            <linearGradient id="sampleBottomCurve" x1="1" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#F00016" stopOpacity="0.5" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* =========================================================================
          SECTION HEADER: Pill Badge, Sample Work Headline, Subtitle
         ========================================================================= */}
      <div className="container mx-auto px-6 pt-16 pb-10 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121212]/90 border border-white/10 text-xs font-mono text-[#ddd] mb-5 shadow-sm backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-[#F00016] animate-pulse" />
          <span className="tracking-[0.2em] uppercase font-bold text-xs text-[#eaeaea]">
            Sample Showcase
          </span>
        </motion.div>

        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-4 leading-[1.08]">
          <span className="text-white">Sample </span>
          <span className="text-[#F00016] drop-shadow-[0_0_35px_rgba(240,0,22,0.4)]">
            Work
          </span>
        </h2>

        <p className="text-base sm:text-lg text-[#999] max-w-2xl mx-auto leading-relaxed font-normal">
          Scroll down to advance through full-screen production samples.
        </p>
      </div>

      {/* =========================================================================
          STACKING CARDS CANVAS
         ========================================================================= */}
      <div ref={cardsContainerRef} className="relative">
        {CLIENT_PROJECTS.map((project, index) => (
          <div
            key={project.id}
            ref={(el) => {
              cardRefs.current[index] = el;
            }}
          >
            <ProjectCard
              project={project}
              index={index}
              total={CLIENT_PROJECTS.length}
              scrollYProgress={scrollYProgress}
              currentlyPlayingId={currentlyPlayingId}
              onSetCurrentlyPlaying={setCurrentlyPlayingId}
              onOpenModal={(videoData) => {
                setCurrentlyPlayingId(null);
                setActiveModalVideo(videoData);
              }}
              onNavigate={navigateToCard}
            />
          </div>
        ))}
      </div>

      {/* Video Lightbox Modal */}
      <VideoModal
        video={activeModalVideo}
        isOpen={!!activeModalVideo}
        onClose={() => setActiveModalVideo(null)}
      />
    </section>
  );
}

function ProjectCard({
  project,
  index,
  total,
  scrollYProgress,
  currentlyPlayingId,
  onSetCurrentlyPlaying,
  onOpenModal,
  onNavigate,
}: {
  project: (typeof CLIENT_PROJECTS)[0];
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  currentlyPlayingId: string | null;
  onSetCurrentlyPlaying: (id: string | null) => void;
  onOpenModal: (video: PortfolioVideo) => void;
  onNavigate: (index: number) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const isPlaying = currentlyPlayingId === project.id;
  const range = [index * (1 / total), (index + 1) * (1 / total)];
  const isLast = index === total - 1;

  // Gentle scale down as following card stacks over
  const scale = useTransform(scrollYProgress, range, isLast ? [1, 1] : [1, 0.96]);

  // Soft dimming veil
  const dimOverlay = useTransform(scrollYProgress, range, isLast ? [0, 0] : [0, 0.48]);

  // Single active video playback
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.play().catch(() => {});
    } else {
      if (!video.paused) {
        video.pause();
      }
    }
  }, [isPlaying]);

  // Auto-pause when scrolled past
  useEffect(() => {
    if (isLast) return;
    const threshold = (index + 0.75) / total;

    const unsubscribe = scrollYProgress.on("change", (latest) => {
      if (isPlaying && latest > threshold) {
        onSetCurrentlyPlaying(null);
      }
    });

    return () => unsubscribe();
  }, [scrollYProgress, index, total, isPlaying, isLast, onSetCurrentlyPlaying]);

  const togglePlay = () => {
    if (isPlaying) {
      onSetCurrentlyPlaying(null);
    } else {
      onSetCurrentlyPlaying(project.id);
    }
  };

  const handleOpenModal = () => {
    onSetCurrentlyPlaying(null);
    onOpenModal({
      id: project.id,
      title: project.client,
      description: project.description,
      category: project.category,
      videoUrl: project.videoUrl,
      thumbnailUrl: project.thumbnailUrl,
      aspectRatio: project.aspectRatio as "16:9" | "9:16",
      tags: project.tags,
    });
  };

  return (
    <div
      ref={cardRef}
      className="sticky top-0 h-screen w-full flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-hidden"
      style={{ zIndex: index + 1 }}
    >
      <motion.div
        style={{ scale }}
        className="w-full max-w-6xl h-[82vh] md:h-[84vh] rounded-3xl bg-[#0c0c0c] border border-white/10 shadow-2xl relative overflow-hidden flex flex-col lg:flex-row transform-gpu will-change-transform"
      >
        {/* Progressive dimming veil */}
        <motion.div
          style={{ opacity: dimOverlay }}
          className="absolute inset-0 bg-[#050505] pointer-events-none z-30"
        />

        {/* =========================================================================
            LEFT COLUMN: Project Details & Navigation Bar (Exact Reference Match)
           ========================================================================= */}
        <div className="w-full lg:w-5/12 p-6 sm:p-8 md:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/[0.08] relative z-20 bg-[#0c0c0c]">
          {/* Top Metadata */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-6">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#F00016]">
                SAMPLE 0{index + 1} / 0{total}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono tracking-wider bg-[#181818] border border-white/10 text-[#aaa]">
                {project.badge}
              </span>
            </div>

            {/* Title with small red underline */}
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-2">
              {project.client}
            </h3>
            <div className="w-8 h-[2.5px] bg-[#F00016] rounded-full mb-4 shadow-[0_0_8px_#F00016]" />

            {/* Category */}
            <p className="text-xs sm:text-sm font-mono font-bold text-[#F00016] uppercase tracking-[0.18em] mb-4">
              {project.category}
            </p>

            {/* Description */}
            <p className="text-sm sm:text-base text-[#999] leading-relaxed mb-6 font-normal">
              {project.description}
            </p>

            {/* Tags Row */}
            <div className="flex flex-wrap items-center gap-2 mb-6">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-full bg-[#141414] border border-white/10 text-xs font-mono text-[#bbb]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Navigation Bar: (←) | Progress Bar | (→) */}
          <div className="pt-6 border-t border-white/[0.08] flex items-center justify-between">
            {/* Previous Arrow Button */}
            <button
              onClick={() => onNavigate(index - 1)}
              disabled={index === 0}
              aria-label="Previous sample"
              className="w-10 h-10 rounded-full border border-white/20 hover:border-[#F00016] bg-[#141414] hover:bg-[#1c1c1c] disabled:opacity-30 disabled:hover:border-white/20 flex items-center justify-center text-white cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            {/* Thin Progress Bar */}
            <div className="flex-1 h-[2px] bg-white/10 mx-5 relative overflow-hidden rounded-full">
              <div
                className="h-full bg-[#F00016] shadow-[0_0_8px_#F00016] transition-all duration-300"
                style={{ width: `${((index + 1) / total) * 100}%` }}
              />
            </div>

            {/* Next Arrow Button */}
            <button
              onClick={() => onNavigate(index + 1)}
              disabled={index === total - 1}
              aria-label="Next sample"
              className="w-10 h-10 rounded-full border border-white/20 hover:border-[#F00016] bg-[#141414] hover:bg-[#1c1c1c] disabled:opacity-30 disabled:hover:border-white/20 flex items-center justify-center text-white cursor-pointer transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* =========================================================================
            RIGHT COLUMN: Video Showcase with Bright Red Circular Play Button
           ========================================================================= */}
        <div className="w-full lg:w-7/12 relative bg-black flex items-center justify-center overflow-hidden">
          {/* Video element */}
          <video
            ref={videoRef}
            src={project.videoUrl}
            poster={project.thumbnailUrl}
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
            onPlay={() => onSetCurrentlyPlaying(project.id)}
            onPause={() => {
              if (isPlaying) onSetCurrentlyPlaying(null);
            }}
            onEnded={() => onSetCurrentlyPlaying(null)}
          />

          {/* Centered Circular Red Play Button */}
          <button
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause Video" : "Play Video"}
            className="absolute z-20 w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-[#F00016] hover:bg-[#D00013] text-white flex items-center justify-center shadow-[0_0_30px_rgba(240,0,22,0.65)] hover:scale-110 active:scale-95 transition-all cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-white text-white" />
            ) : (
              <Play className="w-6 h-6 fill-white text-white ml-1" />
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
