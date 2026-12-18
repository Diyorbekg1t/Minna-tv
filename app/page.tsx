"use client";

import React from "react";
import LandingSubNav from "./components/LandingSubNav";
import AppleTvHero from "./components/AppleTvHero";
import OriginalsSpotlight from "./components/OriginalsSpotlight";
import MarqueeGallery from "./components/MarqueeGallery";
import MovieRow from "./components/MovieRow";
import DevicesAndFaq from "./components/DevicesAndFaq";
import {
  heroMovie,
  trendingMovies,
  newPremieres,
  minnaOriginals,
  Movie,
} from "./data";
import { useTrailer } from "./context/TrailerContext";
import { useAuth } from "./context/AuthContext";

export default function HomePage() {
  const { openTrailer } = useTrailer();
  const { user, toggleWatchlist } = useAuth();

  const handleToggleWatchlist = (movie: Movie) => {
    toggleWatchlist(movie.id);
  };

  const heroSlides: Movie[] = [
    heroMovie,
    trendingMovies[3], // Foundation
    minnaOriginals[1], // For All Mankind
    trendingMovies[1], // Silo
  ];

  const spotlightMovies: Movie[] = [
    heroMovie,
    trendingMovies[3],
    trendingMovies[1],
    newPremieres[0],
    minnaOriginals[1],
    trendingMovies[2],
  ];

  return (
    <div className="min-h-screen bg-black text-[#f5f5f7] flex flex-col font-sans pt-12 sm:pt-[52px]">
      {/* Apple TV-Style Sticky Local Sub-Nav */}
      <LandingSubNav onStreamNow={() => openTrailer(heroMovie)} />

      <main className="flex-1">
        {/* Very First Screen: Full-Bleed Apple TV Landing Hero */}
        <AppleTvHero slides={heroSlides} onStreamNow={openTrailer} />

        {/* Editorial Statements, Offer Cards & Wide Spotlight Carousel */}
        <OriginalsSpotlight
          movies={spotlightMovies}
          onStreamMovie={openTrailer}
        />

        {/* Dual-Row Continuous Marquee Wall */}
        <MarqueeGallery
          rowOne={trendingMovies}
          rowTwo={[...newPremieres, ...minnaOriginals]}
          onSelectMovie={openTrailer}
        />

        {/* Interactive Browseable Catalog Rails */}
        <div
          id="browse-catalog"
          className="relative z-20 pt-8 pb-12 space-y-6 bg-black border-t border-white/[0.08]"
        >
          <MovieRow
            title="Trending Now"
            subtitle="Most watched titles across minna tv this week"
            movies={trendingMovies}
            onSelectMovie={openTrailer}
            watchlist={user.watchlist}
            onToggleWatchlist={handleToggleWatchlist}
          />

          <MovieRow
            title="New Premieres"
            subtitle="Fresh arrivals and newly released episodes"
            movies={newPremieres}
            onSelectMovie={openTrailer}
            watchlist={user.watchlist}
            onToggleWatchlist={handleToggleWatchlist}
          />

          <MovieRow
            title="minna tv Originals"
            subtitle="Available only on minna tv in 4K Dolby Atmos"
            movies={minnaOriginals}
            onSelectMovie={openTrailer}
            watchlist={user.watchlist}
            onToggleWatchlist={handleToggleWatchlist}
          />
        </div>

        {/* Watch Anywhere Devices & Q&A Accordion */}
        <DevicesAndFaq />
      </main>
    </div>
  );
}
