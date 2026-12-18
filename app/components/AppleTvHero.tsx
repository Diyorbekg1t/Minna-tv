"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Play, Pause, ChevronRight, ChevronDown, Plus, Check } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { Movie } from "../data";
import { useAuth } from "../context/AuthContext";

interface AppleTvHeroProps {
  slides: Movie[];
  onStreamNow: (movie: Movie) => void;
}

const SLIDE_DURATION_MS = 6500;
const appleEase = [0.16, 1, 0.3, 1] as const;

export default function AppleTvHero({ slides, onStreamNow }: AppleTvHeroProps) {
  const { user, toggleWatchlist } = useAuth();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [watchlistToast, setWatchlistToast] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const safeSlides = slides.length > 0 ? slides : [];
  const activeMovie = safeSlides[activeIndex] ?? safeSlides[0];
  const isInUpNext = activeMovie ? user.watchlist.includes(activeMovie.id) : false;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0px", "-42px"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);

  useEffect(() => {
    if (isPaused || safeSlides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safeSlides.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [isPaused, safeSlides.length]);

  if (!activeMovie) return null;

  const handleToggleUpNext = () => {
    toggleWatchlist(activeMovie.id);
    setWatchlistToast(
      isInUpNext
        ? `Removed ${activeMovie.title} from Up Next`
        : `Added ${activeMovie.title} to Up Next`
    );
    setTimeout(() => setWatchlistToast(null), 2200);
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 26, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.85, ease: appleEase },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="hero-overview"
      className="relative w-full min-h-[calc(100svh-96px)] sm:min-h-[calc(100svh-100px)] flex flex-col justify-end overflow-hidden bg-black pt-16 pb-12 sm:pb-16 lg:pb-20"
    >
      {/* Full-bleed crossfading & scroll-parallax cinematic stage */}
      <motion.div
        className="absolute inset-0 overflow-hidden gpu-layer"
        style={{ scale: bgScale, y: bgY }}
        aria-hidden="true"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={activeMovie.id}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: isPaused ? 1.04 : 1.0 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.15, ease: appleEase },
              scale: { duration: 9, ease: "easeOut" },
            }}
            className="absolute inset-0"
          >
            <img
              src={activeMovie.backdropImage}
              alt=""
              className="w-full h-full object-cover object-[center_28%]"
            />
          </motion.div>
        </AnimatePresence>

        {/* Subtle Breathing Ambient Cinema Light */}
        <motion.div
          animate={
            isPaused
              ? { opacity: 0.25 }
              : {
                  opacity: [0.2, 0.38, 0.2],
                  scale: [1, 1.08, 1],
                }
          }
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-24 left-1/3 w-[680px] h-[420px] rounded-full bg-white/[0.06] blur-[140px] pointer-events-none"
        />

        {/* Apple-calibrated theatrical contrast scrims */}
        <div className="absolute inset-0 z-[2] bg-gradient-to-b from-black/70 via-black/15 to-transparent" />
        <div
          className="absolute inset-0 z-[2]"
          style={{
            background:
              "linear-gradient(90deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.48) 50%, rgba(0,0,0,0.18) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[58%] z-[2]"
          style={{
            background:
              "linear-gradient(to top, #000000 0%, rgba(0,0,0,0.88) 30%, rgba(0,0,0,0.34) 68%, transparent 100%)",
          }}
        />
      </motion.div>

      {/* Main Content Container (Apple 1060px Grid) */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 w-full max-w-[1060px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-end justify-between gap-8"
      >
        {/* Left: Monumental Staggered Editorial Lockup */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2.5 mb-4 sm:mb-5"
          >
            <motion.span
              whileHover={{ rotate: 6, scale: 1.08 }}
              transition={{ type: "spring", stiffness: 360, damping: 20 }}
              className="w-6 h-6 rounded-[7px] bg-white/15 border border-white/20 backdrop-blur-xl flex items-center justify-center shadow-sm"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-3.5 h-3.5 text-[#f5f5f7]"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="3" width="20" height="14" rx="3" />
                <path d="M8 21h8" />
                <path d="M12 17v4" />
              </svg>
            </motion.span>
            <span className="text-[17px] sm:text-[18px] font-semibold tracking-[-0.02em] text-[#f5f5f7]">
              minna tv
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-[42px] sm:text-[64px] md:text-[76px] lg:text-[86px] font-bold tracking-[-0.035em] leading-[1.04] text-[#f5f5f7]"
          >
            <span className="block">All Minna Originals.</span>
            <span className="block bg-gradient-to-b from-[#f5f5f7] to-[#b8b8be] bg-clip-text text-transparent">
              Only on minna tv.
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-4 sm:mt-5 text-[17px] sm:text-[21px] font-normal tracking-[-0.014em] leading-[1.48] text-[#f5f5f7]/85 max-w-xl"
          >
            Hundreds of exclusive series and acclaimed films — new releases every week, always ad&#8209;free.
          </motion.p>

          {/* Distinct, Purposeful Apple Pill CTAs */}
          <motion.div
            variants={itemVariants}
            className="mt-7 flex flex-wrap items-center gap-3 sm:gap-3.5"
          >
            <motion.button
              onClick={() => onStreamNow(activeMovie)}
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className="h-12 sm:h-[52px] px-7 sm:px-8 rounded-full bg-white text-[#1d1d1f] font-semibold text-[15px] sm:text-[16px] tracking-[-0.01em] hover:bg-[#e8e8ed] transition-colors flex items-center gap-2.5 shadow-2xl shadow-black/40 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-[#1d1d1f]" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeMovie.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.25, ease: appleEase }}
                >
                  Stream {activeMovie.title}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            <motion.a
              href="#originals-showcase"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className="h-12 sm:h-[52px] px-6 sm:px-7 rounded-full bg-white/[0.14] hover:bg-white/[0.22] border border-white/25 backdrop-blur-2xl text-[#f5f5f7] font-medium text-[15px] sm:text-[16px] tracking-[-0.01em] transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>Explore Originals</span>
            </motion.a>

            <div className="relative">
              <motion.button
                onClick={handleToggleUpNext}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                aria-label={
                  isInUpNext
                    ? `Remove ${activeMovie.title} from Up Next`
                    : `Add ${activeMovie.title} to Up Next`
                }
                title={isInUpNext ? "In Up Next" : "Add to Up Next"}
                className={`w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                  isInUpNext
                    ? "bg-white text-[#1d1d1f] border-white shadow-xl"
                    : "bg-white/[0.12] hover:bg-white/[0.22] border-white/25 text-[#f5f5f7] backdrop-blur-2xl"
                }`}
              >
                {isInUpNext ? (
                  <Check className="w-5 h-5 stroke-[2.5]" />
                ) : (
                  <Plus className="w-5 h-5 stroke-[2.2]" />
                )}
              </motion.button>

              <AnimatePresence>
                {watchlistToast && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="absolute left-1/2 -translate-x-1/2 -top-11 whitespace-nowrap px-3.5 py-1.5 rounded-full bg-[#1c1c1e]/95 border border-white/20 text-xs font-medium text-[#f5f5f7] shadow-xl backdrop-blur-xl pointer-events-none"
                  >
                    {watchlistToast}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Pricing / Trial Line */}
          <motion.div
            variants={itemVariants}
            className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#a1a1a6]"
          >
            <span>7 days free, then $9.99/month.</span>
            <span className="hidden sm:inline text-[#6e6e73]">&middot;</span>
            <Link
              href="/signin"
              className="text-[#2997ff] hover:underline inline-flex items-center gap-0.5 font-medium group"
            >
              <span>Accept free trial</span>
              <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Right: Floating Liquid Glass Now-Featuring Switcher & Play/Pause Control */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.45, ease: appleEase }}
          className="flex items-center justify-between md:justify-end gap-3 shrink-0 self-stretch md:self-auto"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/[0.08] border border-white/15 backdrop-blur-2xl">
            <button
              onClick={() => onStreamNow(activeMovie)}
              className="text-left group cursor-pointer min-w-[104px]"
              title={`Stream ${activeMovie.title}`}
            >
              <span className="block text-[11px] uppercase tracking-[0.1em] text-[#a1a1a6]">
                Featuring
              </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeMovie.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="block text-[13px] font-medium text-[#f5f5f7] group-hover:underline"
                >
                  {activeMovie.title}
                </motion.span>
              </AnimatePresence>
            </button>

            <div className="h-5 w-px bg-white/15" />

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Featured Originals">
              {safeSlides.map((slide, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show ${slide.title}`}
                    aria-selected={selected}
                    role="tab"
                    className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                      selected
                        ? "w-7 bg-white/25"
                        : "w-1.5 bg-white/30 hover:bg-white/60"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        key={`${slide.id}-${isPaused ? "paused" : "run"}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPaused ? 0.35 : 1 }}
                        transition={{
                          duration: isPaused ? 0.3 : SLIDE_DURATION_MS / 1000,
                          ease: "linear",
                        }}
                        className="absolute inset-0 origin-left bg-[#f5f5f7] rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.button
            onClick={() => setIsPaused((prev) => !prev)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
            aria-label={isPaused ? "Play background showcase" : "Pause background showcase"}
            title={isPaused ? "Play background showcase" : "Pause background showcase"}
            className="w-10 h-10 rounded-full bg-white/[0.14] hover:bg-white/[0.24] border border-white/25 backdrop-blur-2xl text-[#f5f5f7] flex items-center justify-center transition-colors cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isPaused ? (
                <motion.span
                  key="play"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.18 }}
                >
                  <Play className="w-4 h-4 fill-[#f5f5f7] ml-0.5" />
                </motion.span>
              ) : (
                <motion.span
                  key="pause"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.18 }}
                >
                  <Pause className="w-4 h-4 fill-[#f5f5f7]" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </motion.div>
      </motion.div>

      <motion.a
        href="#originals-showcase"
        style={{ opacity: scrollHintOpacity }}
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        aria-label="Scroll to explore"
        className="hidden sm:flex absolute bottom-3 left-1/2 -translate-x-1/2 z-10 text-[#a1a1a6]/70 hover:text-[#f5f5f7] transition-colors"
      >
        <ChevronDown className="w-5 h-5" />
      </motion.a>
    </section>
  );
}
