"use client";

import React from "react";
import Hero from "../components/Hero";
import MovieRow from "../components/MovieRow";
import { trendingMovies, minnaOriginals, Movie } from "../data";
import { useTrailer } from "../context/TrailerContext";
import { useAuth } from "../context/AuthContext";

const featuredShow: Movie = {
  id: 103,
  title: "Slow Horses",
  genre: "Espionage • Dark Comedy • Thriller",
  year: 2024,
  rating: "TV-MA",
  duration: "4 Seasons • Complete Series",
  quality: "4K HDR",
  audio: "Spatial Audio",
  badge: "minna tv | HIT SERIES",
  description:
    "Jackson Lamb leads Slough House, the administrative purgatory for MI5 service rejects. Despite their blunders, this unconventional unit continually uncovers deadly threats to the realm that Whitehall refuses to acknowledge.",
  backdropImage:
    "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1920&auto=format&fit=crop&q=85",
  posterImage:
    "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&auto=format&fit=crop&q=80",
  videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
};

export default function TVShowsPage() {
  const { openTrailer } = useTrailer();
  const { user, toggleWatchlist } = useAuth();

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Featured Show Hero Banner */}
      <Hero
        movie={featuredShow}
        onWatchNow={openTrailer}
        onPlayTrailer={openTrailer}
      />

      <div className="relative z-20 -mt-16 sm:-mt-24 pb-20 space-y-8">
        {/* Popular Series */}
        <MovieRow
          title="Binge-Worthy TV Series"
          subtitle="Compelling stories designed for endless weekend viewing"
          movies={trendingMovies}
          onSelectMovie={openTrailer}
          watchlist={user.watchlist}
          onToggleWatchlist={(m) => toggleWatchlist(m.id)}
        />

        {/* Drama & Mystery */}
        <MovieRow
          title="Drama & Mystery Sagas"
          subtitle="Complex characters, intense cliffhangers, and deep lore"
          movies={minnaOriginals}
          onSelectMovie={openTrailer}
          watchlist={user.watchlist}
          onToggleWatchlist={(m) => toggleWatchlist(m.id)}
        />

        {/* Critically Acclaimed */}
        <MovieRow
          title="Acclaimed Episodic Television"
          subtitle="Globally acclaimed productions with multi-Emmy recognition"
          movies={[...trendingMovies].reverse()}
          onSelectMovie={openTrailer}
          watchlist={user.watchlist}
          onToggleWatchlist={(m) => toggleWatchlist(m.id)}
        />
      </div>
    </div>
  );
}
