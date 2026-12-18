"use client";

import React from "react";
import { Play, Plus, Check } from "lucide-react";
import { motion } from "framer-motion";
import { Movie } from "../data";

interface MovieCardProps {
  movie: Movie;
  onClick: (movie: Movie) => void;
  onWatchlistToggle?: (movie: Movie) => void;
  isWatchlisted?: boolean;
}

export default function MovieCard({
  movie,
  onClick,
  onWatchlistToggle,
  isWatchlisted = false,
}: MovieCardProps) {
  return (
    <motion.div
      onClick={() => onClick(movie)}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className="group relative flex-none w-[280px] sm:w-[320px] md:w-[356px] snap-start cursor-pointer select-none focus:outline-none"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick(movie);
        }
      }}
    >
      {/* 16:9 Apple TV Card Container */}
      <div className="relative aspect-video w-full rounded-[18px] overflow-hidden bg-[#161617] border border-white/[0.1] card-glow">
        <img
          src={movie.backdropImage || movie.posterImage}
          alt={movie.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Soft bottom gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-65 group-hover:opacity-45 transition-opacity duration-300" />

        {/* Top Row: Badge + Watchlist Action */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-20">
          {movie.badge ? (
            <span className="text-[11px] font-semibold tracking-[0.02em] px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-xl text-[#f5f5f7] border border-white/15 pointer-events-none">
              {movie.badge}
            </span>
          ) : (
            <span />
          )}

          {onWatchlistToggle && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onWatchlistToggle(movie);
              }}
              aria-label={
                isWatchlisted
                  ? `Remove ${movie.title} from Up Next`
                  : `Add ${movie.title} to Up Next`
              }
              title={isWatchlisted ? "In Up Next" : "Add to Up Next"}
              className={`w-8 h-8 rounded-full flex items-center justify-center border backdrop-blur-xl transition-all duration-200 active:scale-90 cursor-pointer ${
                isWatchlisted
                  ? "bg-white text-[#1d1d1f] border-white opacity-100 shadow-lg"
                  : "bg-black/60 hover:bg-white/25 text-[#f5f5f7] border-white/20 opacity-90 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
              }`}
            >
              {isWatchlisted ? (
                <Check className="w-4 h-4 stroke-[2.5]" />
              ) : (
                <Plus className="w-4 h-4 stroke-[2.2]" />
              )}
            </button>
          )}
        </div>

        {/* Play Reveal */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/25 pointer-events-none">
          <div className="w-12 h-12 rounded-full bg-white/95 text-[#1d1d1f] flex items-center justify-center shadow-2xl transform scale-90 group-hover:scale-100 transition-transform duration-300 pl-0.5">
            <Play className="w-5 h-5 fill-[#1d1d1f]" />
          </div>
        </div>

        {/* Bottom Metadata Pill */}
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-black/65 backdrop-blur-md text-[#d2d2d7] border border-white/10">
            {movie.rating}
          </span>
          <span className="text-[11px] font-medium text-[#d2d2d7] bg-black/65 backdrop-blur-md px-2 py-0.5 rounded-md border border-white/10">
            {movie.quality || "4K HDR"}
          </span>
        </div>
      </div>

      {/* Comfortable Apple TV Under-Card Typography */}
      <div className="mt-3 px-1 space-y-0.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[#f5f5f7] font-semibold text-[15px] sm:text-base tracking-[-0.015em] truncate">
            {movie.title}
          </h3>
          <span className="text-[#a1a1a6] text-[13px] tabular-nums shrink-0">
            {movie.year}
          </span>
        </div>
        <p className="text-[13px] text-[#a1a1a6] truncate group-hover:text-[#d2d2d7] transition-colors duration-200">
          {movie.genre}
        </p>
      </div>
    </motion.div>
  );
}
