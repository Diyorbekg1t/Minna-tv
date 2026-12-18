"use client";

import React, { useState } from "react";
import { Play, Pause } from "lucide-react";
import { motion } from "framer-motion";
import { Movie } from "../data";

interface MarqueeGalleryProps {
  rowOne: Movie[];
  rowTwo: Movie[];
  onSelectMovie: (movie: Movie) => void;
}

const appleEase = [0.16, 1, 0.3, 1] as const;

export default function MarqueeGallery({
  rowOne,
  rowTwo,
  onSelectMovie,
}: MarqueeGalleryProps) {
  const [isPaused, setIsPaused] = useState(false);

  const trackOne = [...rowOne, ...rowOne];
  const trackTwo = [...rowTwo, ...rowTwo];

  const renderCard = (movie: Movie, keyPrefix: string, index: number) => (
    <motion.button
      key={`${keyPrefix}-${movie.id}-${index}`}
      onClick={() => onSelectMovie(movie)}
      whileHover={{ y: -6, scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className="group relative flex-none w-[260px] sm:w-[330px] aspect-video rounded-2xl overflow-hidden bg-[#161617] border border-white/10 hover:border-white/30 text-left cursor-pointer shadow-lg hover:shadow-2xl transition-colors"
    >
      <img
        src={movie.backdropImage || movie.posterImage}
        alt={movie.title}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-75 group-hover:opacity-90 transition-opacity" />

      {/* Center Stream Now Pill Reveal */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100">
        <span className="px-4 py-2 rounded-full bg-white text-[#1d1d1f] text-xs font-semibold flex items-center gap-1.5 shadow-xl">
          <span>Stream now</span>
          <Play className="w-3 h-3 fill-[#1d1d1f]" />
        </span>
      </div>

      {/* Bottom Title & Genre */}
      <div className="absolute inset-x-0 bottom-0 p-4">
        <p className="text-[11px] uppercase tracking-[0.08em] text-[#b0b0b6] font-semibold truncate">
          {movie.genre}
        </p>
        <p className="text-[15px] font-semibold tracking-[-0.01em] text-[#f5f5f7] truncate mt-0.5">
          {movie.title}
        </p>
      </div>
    </motion.button>
  );

  return (
    <section className="relative bg-black py-12 sm:py-20 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.75, ease: appleEase }}
        className="max-w-[1060px] mx-auto px-5 sm:px-8 mb-8 flex items-end justify-between gap-4"
      >
        <div>
          <h2 className="text-[26px] sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.12] text-[#f5f5f7]">
            Hundreds of exclusive shows and movies.
          </h2>
          <p className="mt-2 text-[15px] sm:text-[17px] text-[#a1a1a6] leading-relaxed">
            Click any title to launch the player with multi-language dubbing and subtitles.
          </p>
        </div>

        <motion.button
          onClick={() => setIsPaused((prev) => !prev)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 400, damping: 22 }}
          aria-label={isPaused ? "Play gallery" : "Pause gallery"}
          title={isPaused ? "Play gallery" : "Pause gallery"}
          className="w-9 h-9 rounded-full bg-white/[0.1] hover:bg-white/[0.2] border border-white/15 text-[#f5f5f7] flex items-center justify-center transition-colors cursor-pointer shrink-0"
        >
          {isPaused ? (
            <Play className="w-3.5 h-3.5 fill-[#f5f5f7] ml-0.5" />
          ) : (
            <Pause className="w-3.5 h-3.5 fill-[#f5f5f7]" />
          )}
        </motion.button>
      </motion.div>

      {/* Dual Marquee Rails with Edge Fade Masks */}
      <div className="relative space-y-4 sm:space-y-5 marquee-track py-2">
        {/* Left & Right Black Vignette Masks */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-36 z-20"
          style={{
            background: "linear-gradient(to right, #000000 10%, transparent 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-36 z-20"
          style={{
            background: "linear-gradient(to left, #000000 10%, transparent 100%)",
          }}
        />

        {/* Track 1: Glides Left */}
        <div className="flex overflow-hidden py-2">
          <div
            className={`flex gap-4 sm:gap-5 gpu-layer animate-marquee-left ${
              isPaused ? "marquee-paused" : ""
            }`}
          >
            {trackOne.map((m, i) => renderCard(m, "r1", i))}
          </div>
        </div>

        {/* Track 2: Glides Right */}
        <div className="flex overflow-hidden py-2">
          <div
            className={`flex gap-4 sm:gap-5 gpu-layer animate-marquee-right ${
              isPaused ? "marquee-paused" : ""
            }`}
          >
            {trackTwo.map((m, i) => renderCard(m, "r2", i))}
          </div>
        </div>
      </div>
    </section>
  );
}
