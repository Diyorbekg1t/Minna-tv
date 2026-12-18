"use client";

import React from "react";
import Hero from "../components/Hero";
import MovieRow from "../components/MovieRow";
import { minnaOriginals, trendingMovies, Movie } from "../data";
import { useTrailer } from "../context/TrailerContext";
import { useAuth } from "../context/AuthContext";
import { Sparkles, Film, Award, Tv } from "lucide-react";

const flagshipOriginal: Movie = {
  id: 302,
  title: "For All Mankind",
  genre: "Alternative History • Sci-Fi • Drama",
  year: 2025,
  rating: "TV-MA",
  duration: "Season 5 Premiere",
  quality: "4K Dolby Vision",
  audio: "Spatial Audio",
  badge: "minna tv | FLAGSHIP ORIGINAL",
  description:
    "Imagine a world where the global space race never ceased. Decades of daring lunar missions, orbital geopolitics, and deep-space milestones ignite human ingenuity and daring rivalry across the cosmos.",
  backdropImage:
    "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=1920&auto=format&fit=crop&q=85",
  posterImage:
    "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800&auto=format&fit=crop&q=80",
  videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
};

export default function OriginalsPage() {
  const { openTrailer } = useTrailer();
  const { user, toggleWatchlist } = useAuth();

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Flagship Original Hero Banner */}
      <Hero
        movie={flagshipOriginal}
        onWatchNow={openTrailer}
        onPlayTrailer={openTrailer}
      />

      <div className="relative z-20 -mt-16 sm:-mt-24 pb-20 space-y-12">
        {/* Prestige Spotlight Pillars */}
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-6 rounded-[20px] bg-[#161617]/90 border border-white/10 backdrop-blur-md flex flex-col gap-2">
              <Sparkles className="w-5 h-5 text-[#f5f5f7]" />
              <h3 className="font-semibold text-[15px] text-[#f5f5f7]">100% Original</h3>
              <p className="text-[13px] text-[#a1a1a6] leading-relaxed">
                Every story created from the ground up by world-class visionary filmmakers.
              </p>
            </div>
            <div className="p-6 rounded-[20px] bg-[#161617]/90 border border-white/10 backdrop-blur-md flex flex-col gap-2">
              <Film className="w-5 h-5 text-[#f5f5f7]" />
              <h3 className="font-semibold text-[15px] text-[#f5f5f7]">4K Dolby Vision</h3>
              <p className="text-[13px] text-[#a1a1a6] leading-relaxed">
                Stunning high-dynamic range visuals with unmatched color and depth.
              </p>
            </div>
            <div className="p-6 rounded-[20px] bg-[#161617]/90 border border-white/10 backdrop-blur-md flex flex-col gap-2">
              <Award className="w-5 h-5 text-[#f5f5f7]" />
              <h3 className="font-semibold text-[15px] text-[#f5f5f7]">Award-Winning</h3>
              <p className="text-[13px] text-[#a1a1a6] leading-relaxed">
                Globally recognized storytelling honored by prestigious industry awards.
              </p>
            </div>
            <div className="p-6 rounded-[20px] bg-[#161617]/90 border border-white/10 backdrop-blur-md flex flex-col gap-2">
              <Tv className="w-5 h-5 text-[#f5f5f7]" />
              <h3 className="font-semibold text-[15px] text-[#f5f5f7]">Spatial Audio</h3>
              <p className="text-[13px] text-[#a1a1a6] leading-relaxed">
                Immersive theater-grade sound that surrounds you in 360-degree clarity.
              </p>
            </div>
          </div>
        </div>

        {/* Exclusive Originals Rail */}
        <MovieRow
          title="minna tv Exclusive Originals"
          subtitle="Productions exclusively crafted and available only on minna tv"
          movies={minnaOriginals}
          onSelectMovie={openTrailer}
          watchlist={user.watchlist}
          onToggleWatchlist={(m) => toggleWatchlist(m.id)}
        />

        {/* Flagship Series */}
        <MovieRow
          title="Prestige Flagship Series"
          subtitle="Our highest-rated titles captivating audiences worldwide"
          movies={trendingMovies}
          onSelectMovie={openTrailer}
          watchlist={user.watchlist}
          onToggleWatchlist={(m) => toggleWatchlist(m.id)}
        />
      </div>
    </div>
  );
}
