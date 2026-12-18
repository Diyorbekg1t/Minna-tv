"use client";

import React, { createContext, useContext, useState } from "react";
import { Movie } from "../data";
import VideoPlayer from "../components/VideoPlayer";

interface TrailerContextType {
  openTrailer: (movie: Movie) => void;
  closeTrailer: () => void;
  currentMovie: Movie | null;
  isOpen: boolean;
}

const TrailerContext = createContext<TrailerContextType | undefined>(undefined);

export function TrailerProvider({ children }: { children: React.ReactNode }) {
  const [currentMovie, setCurrentMovie] = useState<Movie | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const openTrailer = (movie: Movie) => {
    setCurrentMovie(movie);
    setIsOpen(true);
  };

  const closeTrailer = () => {
    setIsOpen(false);
    setCurrentMovie(null);
  };

  return (
    <TrailerContext.Provider value={{ openTrailer, closeTrailer, currentMovie, isOpen }}>
      {children}
      {isOpen && currentMovie && (
        <VideoPlayer
          movie={currentMovie}
          isOpen={isOpen}
          onBack={closeTrailer}
        />
      )}
    </TrailerContext.Provider>
  );
}

export function useTrailer() {
  const context = useContext(TrailerContext);
  if (!context) {
    throw new Error("useTrailer must be used within a TrailerProvider");
  }
  return context;
}
