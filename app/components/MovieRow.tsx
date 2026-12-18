"use client";

import React, { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { Movie } from "../data";
import MovieCard from "./MovieCard";

interface MovieRowProps {
  title: string;
  subtitle?: string;
  movies: Movie[];
  onSelectMovie: (movie: Movie) => void;
  watchlist?: number[];
  onToggleWatchlist?: (movie: Movie) => void;
}

export default function MovieRow({
  title,
  subtitle,
  movies,
  onSelectMovie,
  watchlist = [],
  onToggleWatchlist,
}: MovieRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const checkScroll = () => {
    if (rowRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = rowRef.current;
      setShowLeftArrow(scrollLeft > 10);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    const current = rowRef.current;
    if (current) {
      current.addEventListener("scroll", checkScroll);
      window.addEventListener("resize", checkScroll);
    }
    return () => {
      if (current) current.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [movies]);

  const handleScroll = (direction: "left" | "right") => {
    if (rowRef.current) {
      const scrollAmount = rowRef.current.clientWidth * 0.78;
      rowRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="relative group/row py-6 text-[#f5f5f7] overflow-hidden"
    >
      {/* Row Header */}
      <div className="max-w-[1380px] mx-auto px-5 sm:px-10 lg:px-14 mb-3.5">
        <h2 className="text-xl sm:text-[26px] font-bold tracking-[-0.025em] text-[#f5f5f7] inline-flex items-center gap-1.5">
          <span>{title}</span>
          <ChevronRight className="w-5 h-5 text-[#86868b]" />
        </h2>
        {subtitle && (
          <p className="text-[14px] sm:text-[15px] text-[#a1a1a6] mt-0.5 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {/* Scroll Rail Container */}
      <div className="relative">
        {showLeftArrow && (
          <button
            onClick={() => handleScroll("left")}
            aria-label={`Scroll ${title} left`}
            className="absolute left-2 sm:left-5 top-[38%] -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#1c1c1e]/85 hover:bg-[#2c2c2e] border border-white/20 backdrop-blur-xl text-[#f5f5f7] flex items-center justify-center opacity-85 md:opacity-0 md:group-hover/row:opacity-100 transition-all duration-300 shadow-2xl hover:scale-105 active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 -ml-0.5" />
          </button>
        )}

        {showRightArrow && (
          <button
            onClick={() => handleScroll("right")}
            aria-label={`Scroll ${title} right`}
            className="absolute right-2 sm:right-5 top-[38%] -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#1c1c1e]/85 hover:bg-[#2c2c2e] border border-white/20 backdrop-blur-xl text-[#f5f5f7] flex items-center justify-center opacity-85 md:opacity-0 md:group-hover/row:opacity-100 transition-all duration-300 shadow-2xl hover:scale-105 active:scale-95 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 -mr-0.5" />
          </button>
        )}

        {/* Horizontal Rail */}
        <div
          ref={rowRef}
          className="flex gap-5 overflow-x-auto scrollbar-hide px-5 sm:px-10 lg:px-14 py-3 scroll-smooth snap-x snap-proximity"
        >
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onClick={onSelectMovie}
              isWatchlisted={watchlist.includes(movie.id)}
              onWatchlistToggle={onToggleWatchlist}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
