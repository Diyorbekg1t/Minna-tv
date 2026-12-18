"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

interface LandingSubNavProps {
  onStreamNow: () => void;
}

export default function LandingSubNav({ onStreamNow }: LandingSubNavProps) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const navAnchors = [
    { label: "Overview", href: "#hero-overview" },
    { label: "Originals", href: "#originals-showcase" },
    { label: "Catalog", href: "#browse-catalog" },
    { label: "Devices", href: "#devices" },
  ];

  return (
    <div className="sticky top-12 sm:top-[52px] z-30 w-full bg-black/72 backdrop-blur-2xl backdrop-saturate-[180%] border-b border-white/[0.12]">
      <div className="max-w-[1060px] mx-auto px-5 sm:px-8 h-12 flex items-center justify-between gap-4">
        <a
          href="#hero-overview"
          className="text-[18px] sm:text-[20px] font-semibold tracking-[-0.025em] text-[#f5f5f7] hover:opacity-85 transition-opacity shrink-0"
        >
          minna tv
        </a>

        <div className="flex items-center gap-4 sm:gap-6 min-w-0">
          <nav
            aria-label="Landing sections"
            className="flex items-center gap-3.5 sm:gap-6 text-xs tracking-[-0.005em] text-[#a1a1a6] overflow-x-auto scrollbar-hide"
          >
            {navAnchors.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="hover:text-[#f5f5f7] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <motion.button
            onClick={onStreamNow}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            className="shrink-0 px-3.5 py-1.5 rounded-full bg-white text-[#1d1d1f] hover:bg-[#e8e8ed] text-xs font-semibold tracking-[-0.01em] transition-colors shadow-sm cursor-pointer"
          >
            Stream now
          </motion.button>
        </div>
      </div>

      {/* Razor-thin Apple scroll progress bar */}
      <motion.div
        aria-hidden="true"
        className="h-[1.5px] w-full origin-left bg-gradient-to-r from-white/40 via-white/90 to-white"
        style={{ scaleX: smoothProgress }}
      />
    </div>
  );
}
