"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { audio } from "@/lib/audioManager";
import { scrollToTop } from "@/lib/scrollToTop";
import { Menu, X, ArrowUpRight, ChevronDown, Volume2, VolumeX } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home", isHome: true },
  { href: "#why-ai", label: "Why Us" },
  { href: "#client-work", label: "Our Work" },
  { href: "#services", label: "Services", hasDropdown: true },
  { href: "#about", label: "About" },
  { href: "#pricing", label: "Pricing", hasDropdown: true },
  { href: "#process", label: "Insights" },
];

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [isSoundOn, setIsSoundOn] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    setIsSoundOn(audio.isSoundEnabled());

    const unsubscribe = audio.subscribe(() => {
      setIsSoundOn(audio.isSoundEnabled());
    });

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Subtle frosted-glass condition after scrolling
      setIsScrolled(currentScrollY > 50);

      // Auto-hide on scroll down, show on scroll up
      if (currentScrollY > 120 && currentScrollY > lastScrollY) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      unsubscribe();
    };
  }, []);

  const handleNavClick = () => {
    audio.playClick();
    setMobileMenuOpen(false);
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    audio.playClick();
    setMobileMenuOpen(false);
    scrollToTop();
    if (typeof window !== "undefined" && window.location.hash) {
      window.history.pushState(null, "", "/");
    }
  };

  const handleNavHover = () => {
    audio.playHoverTick();
  };

  const toggleGlobalSound = () => {
    const newState = audio.toggleSound();
    setIsSoundOn(newState);
  };

  return (
    <>
      <motion.header
        initial={{ y: 0 }}
        animate={{ y: isVisible ? 0 : -90 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#050505]/85 backdrop-blur-md border-b border-white/[0.06] shadow-lg shadow-black/50"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 h-20 sm:h-22 flex items-center justify-between">
          {/* Logo Mark + Brand Title */}
          <Link
            href="/"
            onClick={handleLogoClick}
            onMouseEnter={handleNavHover}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <div className="relative flex items-center justify-center">
              <Image
                src="/images/manify-logo-mark.png"
                alt="Manify Media Logo"
                width={36}
                height={26}
                className="w-auto h-7 sm:h-8 object-contain transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </div>
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-white/90 transition-colors">
              Manify Media
            </span>
          </Link>

          {/* Center Nav Links with Active Red Underline */}
          <nav className="hidden lg:flex items-center gap-7 relative">
            {NAV_LINKS.map((link, idx) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={link.isHome ? handleLogoClick : handleNavClick}
                onMouseEnter={() => {
                  handleNavHover();
                  setHoveredIdx(idx);
                }}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`relative py-1 text-sm font-medium transition-colors flex items-center gap-1 ${
                  link.isHome
                    ? "text-white"
                    : "text-white/80 hover:text-white"
                }`}
              >
                <span>{link.label}</span>
                {link.hasDropdown && (
                  <ChevronDown className="w-3.5 h-3.5 text-white/50 -ml-0.5" />
                )}

                {/* Permanent subtle red underline on Home, or dynamic underline on hover */}
                {link.isHome && hoveredIdx === null && (
                  <div className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#F00016] rounded-full shadow-[0_0_8px_rgba(240,0,22,0.8)]" />
                )}

                {hoveredIdx === idx && (
                  <motion.div
                    layoutId="navbar-hover-underline"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#F00016] rounded-full shadow-[0_0_8px_rgba(240,0,22,0.8)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Right Action: Sound Toggle + "Let's Talk ↗" Pill Button + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            {/* Global Working Sound Toggle */}
            <button
              onClick={toggleGlobalSound}
              title={isSoundOn ? "Sound Enabled - Click to Mute" : "Sound Muted - Click to Unmute"}
              className={`p-2 rounded-full border transition-all flex items-center gap-1.5 cursor-pointer ${
                isSoundOn
                  ? "bg-[#181818] border-[#F00016]/60 text-white shadow-md shadow-[#F00016]/20"
                  : "bg-transparent border-white/15 text-[#777] hover:text-white hover:border-white/30"
              }`}
            >
              {isSoundOn ? (
                <Volume2 className="w-3.5 h-3.5 text-[#F00016] animate-pulse" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
            </button>

            {/* "Let's Talk ↗" Outline Pill Button */}
            <Link
              href="#contact"
              onClick={handleNavClick}
              onMouseEnter={handleNavHover}
              className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2 rounded-full border border-white/30 hover:border-white bg-transparent hover:bg-white/[0.04] text-white text-xs sm:text-sm font-medium tracking-wide transition-all duration-200 cursor-pointer"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-4 h-4 text-white" />
            </Link>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => {
                audio.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              aria-label="Toggle Mobile Menu"
              className="lg:hidden p-2.5 rounded-full bg-[#141414] border border-white/10 text-white hover:border-[#F00016]/50 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-20 z-40 bg-[#0a0a0a]/95 backdrop-blur-2xl border-b border-white/10 p-6 flex flex-col gap-4 lg:hidden shadow-2xl"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={link.isHome ? handleLogoClick : handleNavClick}
                className="text-base font-semibold text-white/90 hover:text-white py-2 flex items-center justify-between border-b border-white/5"
              >
                <span>{link.label}</span>
                {link.hasDropdown && <ChevronDown className="w-4 h-4 text-white/40" />}
              </Link>
            ))}

            <Link
              href="#contact"
              onClick={handleNavClick}
              className="w-full mt-2 py-3 rounded-full border border-white/40 text-center text-white font-semibold flex items-center justify-center gap-2"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
