"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { scrollToTop } from "@/lib/scrollToTop";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";

interface NavbarProps {
  activeTab?: string;
}

const NAV_LINKS = [
  { href: "/", label: "Home", isHome: true },
  { href: "/#why-ai", label: "Why Us" },
  { href: "/#our-work", label: "Our Work" },
  { href: "/#services", label: "Services", hasDropdown: true },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
];

export default function Navbar({ activeTab = "Home" }: NavbarProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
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
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogoClick = (e: React.MouseEvent) => {
    if (typeof window !== "undefined" && window.location.pathname === "/") {
      e.preventDefault();
      setMobileMenuOpen(false);
      scrollToTop();
      if (window.location.hash) {
        window.history.pushState(null, "", "/");
      }
    } else {
      setMobileMenuOpen(false);
    }
  };

  const handleNavClick = (e: React.MouseEvent, href: string, isHome?: boolean) => {
    if (isHome) {
      handleLogoClick(e);
      return;
    }

    setMobileMenuOpen(false);

    if (typeof window === "undefined") return;

    const hashIndex = href.indexOf("#");
    if (hashIndex !== -1 && window.location.pathname === "/") {
      const targetId = href.slice(hashIndex + 1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e.preventDefault();
        const lenis = (window as unknown as { __lenis?: { scrollTo: (el: HTMLElement, opts?: { offset?: number; duration?: number }) => void } }).__lenis;
        if (lenis) {
          lenis.scrollTo(targetEl, { offset: -70, duration: 1.0 });
        } else {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        window.history.pushState(null, "", `#${targetId}`);
      }
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: 0 }}
        animate={{ y: isVisible ? 0 : -90 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#050505]/90 backdrop-blur-md border-b border-white/[0.06] shadow-lg shadow-black/50"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 h-20 sm:h-22 flex items-center justify-between">
          {/* Logo Mark + Brand Title */}
          <Link
            href="/"
            onClick={handleLogoClick}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <div className="relative flex items-center justify-center">
              <Image
                src="/images/logo.png"
                alt="Manify Media Logo"
                width={42}
                height={30}
                className="w-auto h-7 sm:h-8 object-contain transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </div>
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-white/90 transition-colors">
              Manify Media
            </span>
          </Link>

          {/* Center Nav Links with Active Red Underline */}
          <nav className="hidden lg:flex items-center gap-8 relative">
            {NAV_LINKS.map((link, idx) => {
              const isActive = link.label === activeTab || (activeTab === "Home" && link.isHome);

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.isHome)}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className={`relative py-1 text-sm font-medium transition-colors flex items-center gap-1.5 ${
                    isActive
                      ? "text-white"
                      : "text-[#bbb] hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>
                  {link.hasDropdown && (
                    <ChevronDown className="w-3.5 h-3.5 text-[#888] -ml-0.5" />
                  )}

                  {/* Permanent clean red underline on active link when not hovering another link */}
                  {isActive && hoveredIdx === null && (
                    <div className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-[#F00016] rounded-full shadow-[0_0_8px_rgba(240,0,22,0.8)]" />
                  )}

                  {hoveredIdx === idx && (
                    <motion.div
                      layoutId="navbar-hover-underline"
                      className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-[#F00016] rounded-full shadow-[0_0_8px_rgba(240,0,22,0.8)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action: "Let's Talk →" Outlined Pill Button + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <Link
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="hidden sm:inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-white/30 hover:border-white bg-transparent hover:bg-white/[0.04] text-white text-xs sm:text-sm font-medium tracking-wide transition-all duration-200 cursor-pointer"
            >
              <span>Let's Talk</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </Link>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Mobile Menu"
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center p-2.5 rounded-full bg-[#141414] border border-white/10 text-white hover:border-[#F00016]/50 transition-colors cursor-pointer touch-manipulation"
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
                onClick={(e) => handleNavClick(e, link.href, link.isHome)}
                className="text-base font-semibold text-white/90 hover:text-white py-2 flex items-center justify-between border-b border-white/5"
              >
                <span>{link.label}</span>
                {link.hasDropdown && <ChevronDown className="w-4 h-4 text-white/40" />}
              </Link>
            ))}

            <Link
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full mt-2 py-3 rounded-full border border-white/40 text-center text-white font-semibold flex items-center justify-center gap-2"
            >
              <span>Let's Talk</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
