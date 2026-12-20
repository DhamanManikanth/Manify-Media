"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, Maximize2 } from "lucide-react";

const POSTERS_DATA = [
  {
    id: 1,
    title: "Cinematic Blockbuster Visual",
    shortLabel: "Blockbuster Key Visual",
    tagline: "Every Brand Is A Blockbuster",
    category: "Theatrical",
    src: "/images/poster-biryani-blockbuster.jpg",
  },
  {
    id: 2,
    title: "AI-Crafted Campaign Visual",
    shortLabel: "AI Campaign Creative",
    tagline: "High-Impact Commercials & Social",
    category: "Digital Ad",
    src: "/images/poster-ai-videos.png",
  },
  {
    id: 3,
    title: "Minimalist — Brand Editorial",
    shortLabel: "Minimalist Brand Editorial",
    tagline: "Studio Portrait & Product Identity",
    category: "Brand",
    src: "/images/work-2.jpeg",
  },
  {
    id: 4,
    title: "Minimalist Hair Mask — Splash Ad",
    shortLabel: "Minimalist Splash Ad",
    tagline: "Stop-The-Scroll Product Creative",
    category: "Product Ad",
    src: "/images/work-4.png",
  },
  {
    id: 5,
    title: "Minimalist Hair Mask — Botanical Ad",
    shortLabel: "Minimalist Botanical Ad",
    tagline: "Studio Lighting & Brand Identity",
    category: "Product Ad",
    src: "/images/work-5.png",
  },
  {
    id: 6,
    title: "Minimalist — Campaign Key Visual",
    shortLabel: "Minimalist Key Visual",
    tagline: "High-Conversion Brand Showcase",
    category: "Brand",
    src: "/images/work-6.jpeg",
  },
];

export default function PostersShowcase() {
  const [selectedPoster, setSelectedPoster] = useState<(typeof POSTERS_DATA)[0] | null>(null);

  return (
    <section
      id="posters"
      className="relative scroll-mt-24 py-20 lg:py-28 bg-[#080a0e] text-white overflow-hidden"
    >
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-6xl relative z-10">
        {/* Eyebrow matching reference style */}
        <div className="flex items-center gap-3 mb-3">
          <span className="w-5 h-[1px] bg-white/40" />
          <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#8b95a5]">
            Posters &amp; Visuals
          </span>
        </div>

        {/* Bold Heading */}
        <div className="mb-10">
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white">
            Creative <span className="text-[#F00016]">Posters</span> &amp; Brand Identity
          </h2>
        </div>

        {/* Clean 3-Column Grid matching reference screenshot */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {POSTERS_DATA.map((poster) => (
            <motion.div
              key={poster.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setSelectedPoster(poster)}
              className="group rounded-xl overflow-hidden bg-[#111318] border border-white/[0.08] hover:border-white/25 transition-colors flex flex-col cursor-pointer"
            >
              {/* Poster Image Container */}
              <div className="relative w-full aspect-[4/5] bg-[#0a0c10] overflow-hidden">
                <Image
                  src={poster.src}
                  alt={poster.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                />

                {/* Subtle Centered Expand Icon on Hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center pointer-events-none">
                  <span className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-2xl opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200">
                    <Maximize2 className="w-5 h-5" />
                  </span>
                </div>
              </div>

              {/* Clean Minimal Dark Footer Strip (matches video cards) */}
              <div className="px-4 py-3.5 bg-[#0f1115] border-t border-white/[0.06] flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-white truncate">
                  {poster.shortLabel}
                </span>
                <span className="text-xs font-mono text-[#7c8594] shrink-0">
                  {poster.category}
                </span>
              </div>
            </motion.div>
          ))}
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
              className="absolute top-6 right-6 p-2.5 bg-[#141414] rounded-full text-white hover:bg-[#F00016] transition-colors z-50 border border-white/15 cursor-pointer"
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
