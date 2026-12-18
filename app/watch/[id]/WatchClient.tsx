"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { allCatalogMovies, heroMovie } from "../../data";
import VideoPlayer from "../../components/VideoPlayer";

export default function WatchClient({ id }: { id: string }) {
  const router = useRouter();
  const movieId = parseInt(id, 10);
  const movie = allCatalogMovies.find((m) => m.id === movieId) || heroMovie;

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 2) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return <VideoPlayer movie={movie} onBack={handleBack} />;
}
