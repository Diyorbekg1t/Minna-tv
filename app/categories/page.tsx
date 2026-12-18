"use client";

import React, { useState } from "react";
import MovieRow from "../components/MovieRow";
import { allCatalogMovies } from "../data";
import { useTrailer } from "../context/TrailerContext";
import { useAuth } from "../context/AuthContext";
import { Rocket, ShieldAlert, Smile, Clapperboard, Compass, Heart } from "lucide-react";

interface CategoryTile {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  count: number;
}

export default function CategoriesPage() {
  const { openTrailer } = useTrailer();
  const { user, toggleWatchlist } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories: CategoryTile[] = [
    {
      id: "all",
      name: "All Categories",
      icon: Clapperboard,
      description: "Browse the full cinematic catalog",
      count: allCatalogMovies.length,
    },
    {
      id: "sci-fi",
      name: "Sci-Fi & Dystopian",
      icon: Rocket,
      description: "Interstellar odysseys and alternate realities",
      count: allCatalogMovies.filter((m) => m.genre.toLowerCase().includes("sci-fi")).length,
    },
    {
      id: "thriller",
      name: "Crime & Thrillers",
      icon: ShieldAlert,
      description: "High-suspense mysteries and espionage",
      count: allCatalogMovies.filter((m) => m.genre.toLowerCase().includes("thriller")).length,
    },
    {
      id: "drama",
      name: "Prestige Drama",
      icon: Heart,
      description: "Emotionally resonant human stories",
      count: allCatalogMovies.filter((m) => m.genre.toLowerCase().includes("drama")).length,
    },
    {
      id: "comedy",
      name: "Comedy",
      icon: Smile,
      description: "Sharp wit, heartfelt humor, and satire",
      count: allCatalogMovies.filter((m) => m.genre.toLowerCase().includes("comedy")).length,
    },
    {
      id: "action",
      name: "Action & Adventure",
      icon: Compass,
      description: "Adrenaline-fueled quests and combat",
      count: allCatalogMovies.filter((m) => m.genre.toLowerCase().includes("action")).length,
    },
  ];

  const filteredMovies =
    selectedCategory === "all"
      ? allCatalogMovies
      : allCatalogMovies.filter((m) =>
          m.genre.toLowerCase().includes(selectedCategory.toLowerCase())
        );

  return (
    <div className="min-h-screen bg-black text-white font-sans pt-28 sm:pt-36 pb-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 space-y-12">
        {/* Page Title & Intro */}
        <div className="space-y-2">
          <span className="text-xs uppercase font-bold tracking-widest text-neutral-400">
            Curated Collections
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#f5f5f7]">
            Categories &amp; Genres
          </h1>
          <p className="text-[#a1a1a6] text-[15px] sm:text-[17px] leading-relaxed max-w-xl">
            Explore carefully curated cinematic collections, from high-concept science fiction to gripping legal thrillers.
          </p>
        </div>

        {/* Apple TV-style Category Bento Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative p-5 rounded-[20px] text-left transition-all duration-300 flex flex-col justify-between h-36 group cursor-pointer border ${
                  isSelected
                    ? "bg-white text-[#1d1d1f] border-white shadow-xl scale-[1.02]"
                    : "bg-[#161617] hover:bg-[#1c1c1e] border-white/10 text-[#f5f5f7]"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                    isSelected ? "bg-[#1d1d1f] text-white" : "bg-white/10 text-[#d2d2d7] group-hover:text-white"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-[14px] tracking-tight">{cat.name}</h3>
                  <p
                    className={`text-xs mt-0.5 tabular-nums ${
                      isSelected ? "text-[#424245]" : "text-[#a1a1a6]"
                    }`}
                  >
                    {cat.count} Titles
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Category Content Rail */}
        <div className="-mx-6 sm:-mx-12 lg:-mx-16 pt-4">
          <MovieRow
            title={
              selectedCategory === "all"
                ? "All Catalog Titles"
                : `${categories.find((c) => c.id === selectedCategory)?.name || "Selected"}`
            }
            subtitle={`Showing titles matching ${selectedCategory}`}
            movies={filteredMovies}
            onSelectMovie={openTrailer}
            watchlist={user.watchlist}
            onToggleWatchlist={(m) => toggleWatchlist(m.id)}
          />

          {/* Additional Curated Themed Rows */}
          <MovieRow
            title="Sci-Fi & Mind-Bending Realities"
            subtitle="Challenging perception and the nature of memory"
            movies={allCatalogMovies.filter(
              (m) => m.genre.includes("Sci-Fi") || m.genre.includes("Psychological")
            )}
            onSelectMovie={openTrailer}
            watchlist={user.watchlist}
            onToggleWatchlist={(m) => toggleWatchlist(m.id)}
          />

          <MovieRow
            title="Dark Mysteries & Espionage"
            subtitle="Spies, secrets, and high-tension conspiracies"
            movies={allCatalogMovies.filter(
              (m) =>
                m.genre.includes("Thriller") ||
                m.genre.includes("Mystery") ||
                m.genre.includes("Espionage")
            )}
            onSelectMovie={openTrailer}
            watchlist={user.watchlist}
            onToggleWatchlist={(m) => toggleWatchlist(m.id)}
          />
        </div>
      </div>
    </div>
  );
}
