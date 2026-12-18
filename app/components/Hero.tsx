"use client";

import React, { useState } from "react";
import { Play, Plus, Check } from "lucide-react";
import { Movie } from "../data";
import { useAuth } from "../context/AuthContext";

interface HeroProps {
  movie: Movie;
  onWatchNow: (movie: Movie) => void;
  onPlayTrailer: (movie: Movie) => void;
}

export default function Hero({ movie, onWatchNow, onPlayTrailer }: HeroProps) {
  const { user, toggleWatchlist } = useAuth();
  const [showToast, setShowToast] = useState(false);

  const inWatchlist = user.watchlist.includes(movie.id);

  const handleToggleWatchlist = () => {
    toggleWatchlist(movie.id);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 2400);
  };

  return (
    <section className="relative w-full min-h-[84vh] sm:min-h-[90vh] flex items-end pb-20 sm:pb-28 pt-28 px-5 sm:px-12 lg:px-16 overflow-hidden bg-black">
      {/* High-Res Cinematic Backdrop Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transition-transform duration-1000 ease-out"
        style={{
          backgroundImage: `url(${movie.backdropImage})`,
          backgroundPosition: "center 28%",
        }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 hero-vignette opacity-80" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/90 via-black/45 to-transparent" />
        <div className="absolute inset-y-0 left-0 w-full md:w-3/4 hero-gradient-left" />
        <div className="absolute inset-x-0 bottom-0 h-80 hero-gradient-bottom" />
      </div>

      {/* Hero Content Block */}
      <div className="relative z-10 max-w-3xl text-[#f5f5f7] space-y-4 sm:space-y-5 animate-hero-content">
        <div className="inline-flex items-center gap-2">
          <span className="text-xs font-semibold tracking-[0.14em] text-[#d2d2d7] uppercase">
            {movie.badge || "minna tv Original"}
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-[-0.03em] text-[#f5f5f7] leading-[1.03]">
          {movie.title}
        </h1>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 text-sm text-[#d2d2d7] font-medium pt-0.5 tabular-nums">
          <span className="text-[#f5f5f7] font-semibold">{movie.year}</span>
          <span className="text-[#86868b]">&middot;</span>
          <span>{movie.genre}</span>
          <span className="text-[#86868b]">&middot;</span>

          <span className="border border-white/20 bg-white/10 backdrop-blur-md px-2.5 py-0.5 rounded-md text-xs font-semibold text-[#f5f5f7] uppercase tracking-wide">
            {movie.rating}
          </span>

          <span className="border border-white/20 bg-white/10 backdrop-blur-md px-2.5 py-0.5 rounded-md text-xs font-semibold text-[#f5f5f7] uppercase tracking-wide">
            {movie.quality} {movie.audio}
          </span>

          {movie.duration && (
            <>
              <span className="text-[#86868b] hidden md:inline">&middot;</span>
              <span className="text-[#a1a1a6] text-sm hidden md:inline">
                {movie.duration}
              </span>
            </>
          )}
        </div>

        <p className="text-[15px] sm:text-[17px] leading-relaxed line-clamp-3 max-w-2xl text-[#f5f5f7]/85">
          {movie.description}
        </p>

        {/* Apple TV Pill CTAs */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
          <button
            onClick={() => onWatchNow(movie)}
            className="h-12 px-7 sm:px-8 rounded-full bg-white text-[#1d1d1f] font-semibold text-[15px] hover:bg-[#e8e8ed] active:scale-95 transition-all duration-200 flex items-center gap-2.5 shadow-xl shadow-black/40 group cursor-pointer"
          >
            <Play className="w-4 h-4 fill-[#1d1d1f] transition-transform group-hover:scale-110" />
            <span>Stream now</span>
          </button>

          <button
            onClick={() => onPlayTrailer(movie)}
            className="h-12 px-6 sm:px-7 rounded-full bg-white/[0.14] hover:bg-white/[0.22] border border-white/20 backdrop-blur-2xl text-[#f5f5f7] font-medium text-[15px] active:scale-95 transition-all duration-200 flex items-center gap-2.5 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-[#f5f5f7]" />
            <span>Trailer</span>
          </button>

          <div className="relative">
            <button
              onClick={handleToggleWatchlist}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-200 active:scale-90 cursor-pointer ${
                inWatchlist
                  ? "bg-white text-[#1d1d1f] border-white shadow-lg"
                  : "bg-white/[0.12] hover:bg-white/[0.22] border-white/20 text-[#f5f5f7] backdrop-blur-2xl"
              }`}
              aria-label={inWatchlist ? "Remove from Up Next" : "Add to Up Next"}
              title={inWatchlist ? "In Up Next" : "Add to Up Next"}
            >
              {inWatchlist ? (
                <Check className="w-5 h-5 stroke-[2.5]" />
              ) : (
                <Plus className="w-5 h-5 stroke-[2]" />
              )}
            </button>

            {showToast && (
              <div className="absolute left-1/2 -translate-x-1/2 -top-11 whitespace-nowrap bg-[#1c1c1e]/95 border border-white/20 text-[#f5f5f7] text-xs font-medium px-3.5 py-1.5 rounded-full shadow-lg backdrop-blur-xl animate-modal-in pointer-events-none">
                {inWatchlist ? "Added to Up Next" : "Removed from Up Next"}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
