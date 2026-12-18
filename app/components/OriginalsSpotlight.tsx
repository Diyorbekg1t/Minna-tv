"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Play, Pause, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Movie } from "../data";

interface OriginalsSpotlightProps {
  movies: Movie[];
  onStreamMovie: (movie: Movie) => void;
}

const appleEase = [0.16, 1, 0.3, 1] as const;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 70 : -70,
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: appleEase },
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -70 : 70,
    opacity: 0,
    scale: 0.98,
    transition: { duration: 0.4, ease: appleEase },
  }),
};

export default function OriginalsSpotlight({
  movies,
  onStreamMovie,
}: OriginalsSpotlightProps) {
  const [[currentIndex, direction], setSlideState] = useState<[number, number]>([0, 1]);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const count = movies.length;

  useEffect(() => {
    if (!isAutoPlaying || count <= 1) return;
    const interval = setInterval(() => {
      setSlideState(([prev]) => [(prev + 1) % count, 1]);
    }, 5500);
    return () => clearInterval(interval);
  }, [isAutoPlaying, count]);

  const handlePrev = () => {
    setSlideState(([prev]) => [(prev - 1 + count) % count, -1]);
  };

  const handleNext = () => {
    setSlideState(([prev]) => [(prev + 1) % count, 1]);
  };

  const handleJump = (targetIdx: number) => {
    setSlideState(([prev]) => [targetIdx, targetIdx >= prev ? 1 : -1]);
  };

  if (count === 0) return null;

  const prevIndex = (currentIndex - 1 + count) % count;
  const nextIndex = (currentIndex + 1) % count;
  const activeMovie = movies[currentIndex];
  const prevMovie = movies[prevIndex];
  const nextMovie = movies[nextIndex];

  const offers = [
    {
      eyebrow: "Buy a qualifying TV or streaming stick",
      title: "3 months free.",
      description:
        "Enjoy 3 months of minna tv on us when you sign in on an eligible smart TV or streaming player.",
      ctaLabel: "Check eligibility",
      href: "/signin",
      variant: "glass" as const,
    },
    {
      eyebrow: "Free 7-day trial",
      title: "$9.99/mo.",
      description:
        "A monthly subscription is just $9.99 per month after a free 7-day trial. Share with up to five people.",
      ctaLabel: "Try it free",
      href: "/signin",
      variant: "solid" as const,
    },
    {
      eyebrow: "minna tv Premier",
      title: "Bundle & save.",
      description:
        "Unlock 4K Dolby Vision passes, offline downloads, and synchronized multi-language dubbing.",
      ctaLabel: "Explore plans",
      href: "/profile",
      variant: "glass" as const,
    },
  ];

  return (
    <div className="bg-black text-[#f5f5f7]">
      {/* Apple TV Scroll-Illuminated Editorial Statements + Offer Cards */}
      <section className="max-w-[1060px] mx-auto px-5 sm:px-8 pt-20 sm:pt-28 pb-16 sm:pb-24">
        <div className="space-y-6 sm:space-y-8 max-w-4xl">
          <motion.h2
            initial={{ opacity: 0.15, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.55 }}
            transition={{ duration: 0.75, ease: appleEase }}
            className="text-[28px] sm:text-[42px] md:text-[52px] font-bold tracking-[-0.03em] leading-[1.1] text-[#f5f5f7]"
          >
            New Minna Originals every month — always ad&#8209;free.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0.12, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.55 }}
            transition={{ duration: 0.75, delay: 0.06, ease: appleEase }}
            className="text-[24px] sm:text-[36px] md:text-[44px] font-bold tracking-[-0.03em] leading-[1.12] text-[#86868b]"
          >
            Stream on the minna tv app across Apple, smart TVs, and web.
          </motion.p>
          <motion.p
            initial={{ opacity: 0.12, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.55 }}
            transition={{ duration: 0.75, delay: 0.12, ease: appleEase }}
            className="text-[24px] sm:text-[36px] md:text-[44px] font-bold tracking-[-0.03em] leading-[1.12] text-[#86868b]"
          >
            Share one subscription with up to five people.
          </motion.p>
        </div>

        {/* 3-Column Staggered Apple Offer Grid */}
        <div className="mt-14 sm:mt-20 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {offers.map((offer, idx) => (
            <motion.div
              key={offer.eyebrow}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: idx * 0.1, ease: appleEase }}
              whileHover={{ y: -6 }}
              className="group relative rounded-[24px] bg-[#161617] border border-white/[0.08] p-7 sm:p-8 flex flex-col justify-between gap-8 hover:border-white/25 transition-colors overflow-hidden"
            >
              {/* Subtle top sheen on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />

              <div className="space-y-2.5">
                <p className="text-[13px] font-semibold tracking-[-0.01em] text-[#a1a1a6]">
                  {offer.eyebrow}
                </p>
                <h3 className="text-[30px] sm:text-[34px] font-bold tracking-[-0.03em] leading-[1.08] text-[#f5f5f7]">
                  {offer.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#b0b0b6] pt-1">
                  {offer.description}
                </p>
              </div>

              <div>
                <Link
                  href={offer.href}
                  className={`inline-flex items-center justify-center px-5 py-2.5 rounded-full text-[13px] font-semibold tracking-[-0.01em] transition-all active:scale-95 ${
                    offer.variant === "solid"
                      ? "bg-white text-[#1d1d1f] hover:bg-[#e8e8ed]"
                      : "bg-white/[0.1] text-[#f5f5f7] hover:bg-white/[0.18] border border-white/15"
                  }`}
                >
                  {offer.ctaLabel}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Edge-Bleeding Wide Spotlight Carousel (Apple TV Showcase Style) */}
      <section
        id="originals-showcase"
        className="relative py-12 sm:py-20 overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: appleEase }}
          className="max-w-[1060px] mx-auto px-5 sm:px-8 mb-8 flex items-end justify-between gap-4"
        >
          <div>
            <p className="text-[12px] uppercase tracking-[0.14em] font-semibold text-[#86868b] mb-2">
              Spotlight Series &amp; Films
            </p>
            <h2 className="text-[30px] sm:text-[44px] font-bold tracking-[-0.03em] leading-[1.08] text-[#f5f5f7]">
              Watch what everyone is talking about.
            </h2>
          </div>

          <motion.button
            onClick={() => setIsAutoPlaying((prev) => !prev)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
            aria-label={isAutoPlaying ? "Pause spotlight carousel" : "Play spotlight carousel"}
            className="w-9 h-9 rounded-full bg-white/[0.1] hover:bg-white/[0.2] border border-white/15 text-[#f5f5f7] flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            {isAutoPlaying ? (
              <Pause className="w-3.5 h-3.5 fill-[#f5f5f7]" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-[#f5f5f7] ml-0.5" />
            )}
          </motion.button>
        </motion.div>

        {/* 3-Card Stage: Left Peek + Center Animated Slide + Right Peek */}
        <div className="relative flex items-center justify-center gap-4 sm:gap-6 px-4 sm:px-8">
          {/* Left Peeking Slide (Desktop) */}
          <motion.button
            onClick={handlePrev}
            whileHover={{ scale: 1.03, opacity: 0.65 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.25 }}
            aria-label={`Previous: ${prevMovie.title}`}
            className="hidden lg:block relative w-[240px] xl:w-[320px] aspect-video rounded-[20px] overflow-hidden opacity-35 shrink-0 cursor-pointer border border-white/10"
          >
            <img
              src={prevMovie.backdropImage}
              alt={prevMovie.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-transparent to-black/30" />
          </motion.button>

          {/* Center Active Slide with Directional AnimatePresence */}
          <div className="relative w-full max-w-[1000px] aspect-[16/10] sm:aspect-video rounded-[24px] overflow-hidden border border-white/15 bg-[#111113] shadow-2xl shrink-0 group">
            <AnimatePresence initial={false} custom={direction} mode="sync">
              <motion.div
                key={activeMovie.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-0"
              >
                <img
                  src={activeMovie.backdropImage}
                  alt={activeMovie.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />

                {/* Vignette Overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.42) 45%, rgba(0,0,0,0.12) 100%)",
                  }}
                />

                {/* Bottom Content Overlay */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.14, ease: appleEase }}
                  className="absolute inset-x-0 bottom-0 p-6 sm:p-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
                >
                  <div className="max-w-xl space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.06em] uppercase text-[#a1a1a6]">
                      <span className="text-[#f5f5f7]">
                        {activeMovie.badge || "Minna Original"}
                      </span>
                      <span>&middot;</span>
                      <span>{activeMovie.genre}</span>
                    </div>
                    <h3 className="text-2xl sm:text-4xl font-bold tracking-[-0.025em] text-[#f5f5f7]">
                      {activeMovie.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#f5f5f7]/80 line-clamp-2 leading-relaxed">
                      {activeMovie.description}
                    </p>
                  </div>

                  <motion.button
                    onClick={() => onStreamMovie(activeMovie)}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 420, damping: 24 }}
                    className="self-start sm:self-end shrink-0 h-11 px-6 rounded-full bg-white text-[#1d1d1f] hover:bg-[#e8e8ed] font-semibold text-sm flex items-center gap-2 shadow-xl transition-colors cursor-pointer"
                  >
                    <span>Stream now</span>
                    <Play className="w-3.5 h-3.5 fill-[#1d1d1f]" />
                  </motion.button>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Prev / Next Floating Glass Arrows */}
            <motion.button
              onClick={handlePrev}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Previous title"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 border border-white/20 backdrop-blur-xl text-white flex items-center justify-center transition-colors opacity-90 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>

            <motion.button
              onClick={handleNext}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Next title"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 border border-white/20 backdrop-blur-xl text-white flex items-center justify-center transition-colors opacity-90 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Right Peeking Slide (Desktop) */}
          <motion.button
            onClick={handleNext}
            whileHover={{ scale: 1.03, opacity: 0.65 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.25 }}
            aria-label={`Next: ${nextMovie.title}`}
            className="hidden lg:block relative w-[240px] xl:w-[320px] aspect-video rounded-[20px] overflow-hidden opacity-35 shrink-0 cursor-pointer border border-white/10"
          >
            <img
              src={nextMovie.backdropImage}
              alt={nextMovie.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-black/75 via-transparent to-black/30" />
          </motion.button>
        </div>

        {/* Minimal Apple Dot Pagination with Spring layoutId Indicator */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {movies.map((m, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={m.id}
                onClick={() => handleJump(idx)}
                aria-label={`Go to ${m.title}`}
                className="relative h-2 flex items-center justify-center cursor-pointer"
              >
                {active ? (
                  <motion.span
                    layoutId="spotlight-active-dot"
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    className="block w-6 h-2 rounded-full bg-[#f5f5f7]"
                  />
                ) : (
                  <span className="block w-2 h-2 rounded-full bg-white/25 hover:bg-white/50 transition-colors" />
                )}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
