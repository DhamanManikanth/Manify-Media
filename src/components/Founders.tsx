"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Cpu, Film, TrendingUp, Sparkles, User, Globe } from "lucide-react";

interface Founder {
  id: string;
  name: string;
  role: string;
  photoSrc: string;
  initials: string;
  bioPoints: string[];
  socials: {
    platform: "linkedin" | "instagram" | "youtube" | "portfolio";
    label: string;
    href: string;
  }[];
}

const founders: Founder[] = [
  {
    id: "dhaman",
    name: "Dhaman",
    role: "AI CREATIVE PRODUCER | CONTENT CREATOR | DIGITAL STORYTELLER",
    photoSrc: "/images/founders/dhaman.jpg",
    initials: "DM",
    bioPoints: [
      "Experience in content creation and AI-powered creative production.",
      "Hands-on experience creating AI-generated videos, advertisements, and visual content.",
      "Managed and created content for Instagram and YouTube channels.",
      "Interested in AI creativity, filmmaking, branding, and digital storytelling.",
      "Passionate about turning creative ideas into impactful content for the digital world.",
    ],
    socials: [
      {
        platform: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/dhaman-manikanth-goli",
      },
      {
        platform: "instagram",
        label: "Instagram",
        href: "https://www.instagram.com/dhaman_manikanth/?hl=en",
      },
      {
        platform: "youtube",
        label: "YouTube",
        href: "https://www.youtube.com/@Dhaman_explores",
      },
      {
        platform: "portfolio",
        label: "Portfolio",
        href: "https://dmk-portifolio.vercel.app/",
      },
    ],
  },
  {
    id: "manideep",
    name: "Manideep",
    role: "AI ENTHUSIAST | AI AGENTS | CREATIVE VIDEO PRODUCTION",
    photoSrc: "/images/founders/manideep.jpg",
    initials: "MD",
    bioPoints: [
      "Completed two internships focused on AI agents and AI technologies.",
      "Experience working on AI-powered advertisements and video production.",
      "Interested in building intelligent AI agents and creative automation solutions.",
      "Passionate about combining AI technology with real-world business solutions.",
    ],
    socials: [
      {
        platform: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/rachamadugusaimanideep/",
      },
      {
        platform: "instagram",
        label: "Instagram",
        href: "https://www.instagram.com/saimanideep_999?utm_source=ig_web_button_share_sheet&psln=ZDNlZDc0MzIxNw==",
      },
    ],
  },
];

const highlights = [
  {
    icon: Cpu,
    title: "AI & Technology",
    description: "AI agents, neural pipelines, and intelligent automation solutions.",
  },
  {
    icon: Film,
    title: "Creative Production",
    description: "Cinematic brand videos, reels, animations, and narrative storytelling.",
  },
  {
    icon: TrendingUp,
    title: "Digital Growth",
    description: "High-impact visual strategy and audience engagement for modern brands.",
  },
];

function SocialIcon({ platform }: { platform: "linkedin" | "instagram" | "youtube" | "portfolio" }) {
  switch (platform) {
    case "linkedin":
      return (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.67 1.67 0 1 0 0-3.34 1.67 1.67 0 0 0 0 3.34m1.39 9.74v-8.37H5.07v8.37h2.78z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          className="w-3.5 h-3.5 fill-none stroke-current"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "youtube":
      return (
        <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case "portfolio":
      return <Globe className="w-3.5 h-3.5" />;
    default:
      return null;
  }
}

interface FoundersProps {
  isPage?: boolean;
}

export default function Founders({ isPage = false }: FoundersProps) {
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  return (
    <section
      id="about"
      className={`relative ${
        isPage ? "py-12 lg:py-16" : "py-20 lg:py-28"
      } bg-[#050505] text-white overflow-hidden`}
    >
      {/* 1. Top-Left Red Radial Ambient Glow & Curved Ring Strokes */}
      <div className="absolute -top-32 -left-20 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(240,0,22,0.3)_0%,rgba(180,0,18,0.1)_45%,transparent_75%)] blur-[100px] pointer-events-none z-0" />
      <div className="absolute -top-12 -left-12 w-80 h-80 opacity-35 pointer-events-none z-0">
        <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
          <circle
            cx="60"
            cy="60"
            r="110"
            stroke="#F00016"
            strokeWidth="1.5"
            strokeOpacity="0.4"
          />
          <circle
            cx="60"
            cy="60"
            r="140"
            stroke="#F00016"
            strokeWidth="1"
            strokeOpacity="0.2"
            strokeDasharray="4 6"
          />
        </svg>
      </div>

      {/* 2. Bottom-Right Curved Red Shapes & Ambient Glow */}
      <div className="absolute -bottom-24 -right-20 w-[550px] h-[450px] bg-[radial-gradient(ellipse_at_bottom_right,rgba(240,0,22,0.22)_0%,transparent_70%)] blur-[95px] pointer-events-none z-0" />
      <div className="absolute -bottom-12 -right-12 w-88 h-88 opacity-35 pointer-events-none z-0">
        <svg viewBox="0 0 240 240" fill="none" className="w-full h-full">
          <circle
            cx="180"
            cy="180"
            r="130"
            stroke="#F00016"
            strokeWidth="1.5"
            strokeOpacity="0.35"
          />
          <circle
            cx="180"
            cy="180"
            r="165"
            stroke="#F00016"
            strokeWidth="1"
            strokeOpacity="0.2"
            strokeDasharray="4 6"
          />
        </svg>
      </div>

      {/* 3. Subtle Floating Crimson Accent Dot */}
      <div className="absolute top-28 left-[18%] w-1.5 h-1.5 rounded-full bg-[#F00016] shadow-[0_0_8px_#F00016] opacity-75 pointer-events-none" />

      {/* =========================================================================
          MAIN CONTAINER
         ========================================================================= */}
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header: Pill Badge, Two Minds / One Creative Vision */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121212]/90 border border-white/10 text-xs font-mono text-[#ddd] mb-5 shadow-sm backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-[#F00016] animate-pulse" />
            <span className="tracking-[0.2em] uppercase font-bold">OUR TEAM</span>
          </motion.div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-5 leading-[1.08]">
            <span className="text-white">Two Minds. </span>
            <span className="text-[#F00016] drop-shadow-[0_0_35px_rgba(240,0,22,0.35)]">
              One Creative Vision.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#999] max-w-2xl mx-auto leading-relaxed mb-6 font-normal">
            We are two young creators passionate about AI, technology, storytelling, and building creative solutions. We combine our different experiences to turn ideas into engaging digital experiences.
          </p>

          {/* Centered red accent line divider */}
          <div className="w-12 h-[2px] bg-[#F00016] mx-auto rounded-full shadow-[0_0_10px_rgba(240,0,22,0.8)]" />
        </div>

        {/* =========================================================================
            FOUNDERS 2-CARD SIDE-BY-SIDE GRID
           ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto mb-20 items-stretch">
          {founders.map((founder, idx) => {
            const hasError = imageErrors[founder.id];

            return (
              <motion.div
                key={founder.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="relative rounded-3xl bg-[#0c0c0c] border border-white/10 hover:border-[#F00016]/40 p-7 sm:p-9 shadow-2xl flex flex-col justify-between transition-all duration-300 group overflow-hidden"
              >
                {/* Ambient interior corner glow */}
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#F00016]/8 rounded-full blur-3xl pointer-events-none group-hover:bg-[#F00016]/15 transition-colors" />

                <div>
                  {/* Card Header: Profile Photo + Co-Founder Details */}
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-7 relative z-10">
                    {/* Profile Photo Container */}
                    <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-2xl overflow-hidden shrink-0 bg-[#161616] border border-white/15 group-hover:border-[#F00016]/50 transition-colors shadow-xl">
                      {!hasError ? (
                        <Image
                          src={founder.photoSrc}
                          alt={founder.name}
                          fill
                          sizes="(max-width: 640px) 128px, 150px"
                          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          onError={() =>
                            setImageErrors((prev) => ({ ...prev, [founder.id]: true }))
                          }
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-[#141414] text-center p-2">
                          <User className="w-8 h-8 text-[#F00016] mb-1" />
                          <span className="text-xs font-bold text-white/80">
                            {founder.initials}
                          </span>
                        </div>
                      )}

                      {/* Glowing red bottom-left accent outline on first card */}
                      {idx === 0 && (
                        <div className="absolute inset-0 rounded-2xl border-l-2 border-b-2 border-[#F00016] shadow-[inset_4px_-4px_12px_rgba(240,0,22,0.4)] pointer-events-none" />
                      )}
                    </div>

                    {/* Profile Meta & Social Icons */}
                    <div className="text-center sm:text-left flex-1">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#181818] border border-white/10 text-[10px] uppercase font-bold tracking-wider text-[#ccc] mb-2 shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F00016]" />
                        <span>CO-FOUNDER</span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-1.5 tracking-tight">
                        {founder.name}
                      </h3>

                      <p className="text-xs sm:text-[13px] font-bold tracking-wider text-[#F00016] uppercase mb-4 leading-relaxed font-mono">
                        {founder.role}
                      </p>

                      {/* Dark Circular Social Icons with Red Accents */}
                      <div className="flex items-center justify-center sm:justify-start gap-2.5">
                        {founder.socials.map((social) => (
                          <a
                            key={social.platform}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${founder.name} on ${social.label}`}
                            title={social.label}
                            className="w-8 h-8 rounded-full bg-[#141414] border border-white/15 hover:border-[#F00016] text-[#F00016] hover:bg-[#F00016] hover:text-white transition-all flex items-center justify-center shadow-sm cursor-pointer"
                          >
                            <SocialIcon platform={social.platform} />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Thin Divider Line */}
                  <div className="w-full h-[1px] bg-white/10 my-6" />

                  {/* Bullet Points with Concentric Target Icon */}
                  <div className="space-y-3.5 relative z-10">
                    {founder.bioPoints.map((point, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-4 h-4 rounded-full border border-[#F00016] flex items-center justify-center shrink-0 mt-0.5 shadow-[0_0_6px_rgba(240,0,22,0.4)]">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#F00016]" />
                        </div>
                        <p className="text-sm text-[#A3A3A3] leading-relaxed">
                          {point}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* =========================================================================
            SYNERGY: "What We Bring Together"
           ========================================================================= */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="text-center mb-8">
            <span className="text-xs uppercase tracking-[0.2em] font-mono text-[#777]">
              Our Synergy
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1.5">
              What We Bring Together
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#0c0c0c] border border-white/10 hover:border-[#F00016]/40 p-6 sm:p-7 rounded-2xl transition-all duration-300 group shadow-md"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#141414] border border-white/10 group-hover:border-[#F00016]/40 group-hover:bg-[#F00016]/10 flex items-center justify-center mb-4 transition-colors">
                    <Icon className="w-5 h-5 text-[#F00016]" />
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-white mb-1.5">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#888] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* =========================================================================
            VISION STATEMENT QUOTE
           ========================================================================= */}
        <div className="max-w-3xl mx-auto text-center">
          <div className="relative rounded-2xl p-7 sm:p-9 bg-[#0c0c0c] border border-white/10 hover:border-[#F00016]/30 transition-colors overflow-hidden shadow-xl">
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-48 h-20 bg-[#F00016]/20 rounded-full blur-2xl pointer-events-none" />
            <Sparkles className="w-6 h-6 text-[#F00016] mx-auto mb-3 animate-pulse" />
            <p className="text-lg sm:text-xl font-bold text-white max-w-xl mx-auto leading-relaxed">
              &ldquo;We&apos;re not just creating content. We&apos;re exploring what&apos;s possible when creativity meets AI.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
