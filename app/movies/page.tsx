"use client";

import React, { useState } from "react";
import Hero from "../components/Hero";
import MovieRow from "../components/MovieRow";
import { newPremieres, trendingMovies, Movie } from "../data";
import { useTrailer } from "../context/TrailerContext";
import { useAuth } from "../context/AuthContext";

const featuredMovie: Movie = {
  id: 201,
  title: "Presumed Innocent",
  genre: "Legal Thriller • Mystery • Drama",
  year: 2025,
  rating: "TV-MA",
  duration: "2h 14m",
  quality: "4K Dolby Vision",
  audio: "Dolby Atmos",
  badge: "minna tv | FEATURE FILM",
  description:
    "A gripping journey through the Chicago Prosecuting Attorney’s office when chief deputy prosecutor is accused of a shocking murder. Secrets, obsessions, and twists test the fragile limits of loyalty and justice.",
  backdropImage:
    "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1920&auto=format&fit=crop&q=85",
  posterImage:
    "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&auto=format&fit=crop&q=80",
  videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
};

export default function MoviesPage() {
  const { openTrailer } = useTrailer();
  const { user, toggleWatchlist } = useAuth();
  const [selectedGenre, setSelectedGenre] = useState("All");

  const genres = ["All", "Thriller", "Sci-Fi", "Drama", "Comedy", "Action"];

  const filteredMovies =
    selectedGenre === "All"
      ? newPremieres
      : newPremieres.filter((m) =>
          m.genre.toLowerCase().includes(selectedGenre.toLowerCase())
        );

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Featured Movie Hero Banner */}
      <Hero
        movie={featuredMovie}
        onWatchNow={openTrailer}
        onPlayTrailer={openTrailer}
      />

      <div className="relative z-20 -mt-16 sm:-mt-24 pb-20 space-y-8">
        {/* Genre Filter Pills */}
        <div className="max-w-[1380px] mx-auto px-5 sm:px-10 lg:px-14 flex items-center gap-2.5 overflow-x-auto scrollbar-hide py-2">
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                selectedGenre === genre
                  ? "bg-white text-[#1d1d1f] shadow-md"
                  : "bg-[#161617] hover:bg-[#1c1c1e] text-[#d2d2d7] border border-white/12"
              }`}
            >
              {genre}
            </button>
          ))}
        </div>

        {/* Filtered Movies Rail */}
        <MovieRow
          title={selectedGenre === "All" ? "Featured Movies" : `${selectedGenre} Movies`}
          subtitle="Top cinema releases available to stream immediately"
          movies={filteredMovies}
          onSelectMovie={openTrailer}
          watchlist={user.watchlist}
          onToggleWatchlist={(m) => toggleWatchlist(m.id)}
        />

        {/* Critically Acclaimed Cinema */}
        <MovieRow
          title="Award-Winning Cinema"
          subtitle="Critically celebrated masterpieces and festival selections"
          movies={trendingMovies}
          onSelectMovie={openTrailer}
          watchlist={user.watchlist}
          onToggleWatchlist={(m) => toggleWatchlist(m.id)}
        />

        {/* High-Stakes Action & Thrillers */}
        <MovieRow
          title="Action & Psychological Thrillers"
          subtitle="Edge-of-your-seat drama in immersive surround sound"
          movies={[...newPremieres].reverse()}
          onSelectMovie={openTrailer}
          watchlist={user.watchlist}
          onToggleWatchlist={(m) => toggleWatchlist(m.id)}
        />
      </div>
    </div>
  );
}
