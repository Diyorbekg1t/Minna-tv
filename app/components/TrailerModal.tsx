"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, Play, Pause, Volume2, VolumeX, Maximize, RotateCcw, RotateCw } from "lucide-react";
import { Movie } from "../data";

interface TrailerModalProps {
  movie: Movie | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function TrailerModal({ movie, isOpen, onClose }: TrailerModalProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === " " && isOpen) {
        e.preventDefault();
        togglePlay();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
      setIsPlaying(true);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !movie) return null;

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime;
      const duration = videoRef.current.duration;
      if (duration > 0) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const targetPercent = parseFloat(e.target.value);
    if (videoRef.current && videoRef.current.duration) {
      videoRef.current.currentTime = (targetPercent / 100) * videoRef.current.duration;
      setProgress(targetPercent);
    }
  };

  const handleSkip = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime + seconds);
    }
  };

  const handleFullscreen = () => {
    if (videoRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        videoRef.current.requestFullscreen();
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10 bg-black/90 backdrop-blur-xl transition-all duration-300"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-5xl rounded-3xl bg-neutral-950 border border-white/15 overflow-hidden shadow-2xl flex flex-col animate-modal-in">
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-b from-black/80 to-transparent absolute top-0 left-0 right-0 z-20">
          <div className="flex items-center gap-3">
            <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-white/20 text-white">
              {movie.badge || "minna tv"}
            </span>
            <h3 className="text-white font-semibold text-base sm:text-lg tracking-tight">
              {movie.title}
            </h3>
            <span className="text-neutral-400 text-xs hidden sm:inline">• {movie.year}</span>
          </div>

          <button
            onClick={onClose}
            aria-label="Close trailer"
            className="w-9 h-9 rounded-full bg-black/60 hover:bg-white/20 text-white flex items-center justify-center transition border border-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Canvas Container */}
        <div className="relative w-full aspect-video bg-black flex items-center justify-center group">
          <video
            ref={videoRef}
            src={movie.videoUrl || "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"}
            poster={movie.backdropImage}
            autoPlay
            playsInline
            onTimeUpdate={handleTimeUpdate}
            onEnded={() => setIsPlaying(false)}
            className="w-full h-full object-cover"
          />

          {/* Large Center Play Indicator on Pause */}
          {!isPlaying && (
            <button
              onClick={togglePlay}
              className="absolute w-20 h-20 rounded-full bg-white/90 text-black flex items-center justify-center shadow-2xl pl-1 hover:scale-105 transition"
            >
              <Play className="w-8 h-8 fill-black" />
            </button>
          )}

          {/* Bottom Player Overlay Controls */}
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 bg-gradient-to-t from-black via-black/80 to-transparent flex flex-col gap-3 opacity-95 group-hover:opacity-100 transition-opacity">
            {/* Scrubber Bar */}
            <div className="w-full flex items-center gap-3">
              <input
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={handleSeek}
                className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white"
              />
            </div>

            <div className="flex items-center justify-between text-white text-sm">
              <div className="flex items-center gap-4">
                <button
                  onClick={togglePlay}
                  className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center hover:bg-neutral-200 transition"
                  aria-label={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-black" />
                  ) : (
                    <Play className="w-4 h-4 fill-black ml-0.5" />
                  )}
                </button>

                <button
                  onClick={() => handleSkip(-10)}
                  className="text-neutral-400 hover:text-white transition"
                  aria-label="Rewind 10 seconds"
                >
                  <RotateCcw className="w-5 h-5" />
                </button>

                <button
                  onClick={() => handleSkip(10)}
                  className="text-neutral-400 hover:text-white transition"
                  aria-label="Fast forward 10 seconds"
                >
                  <RotateCw className="w-5 h-5" />
                </button>

                <button
                  onClick={toggleMute}
                  className="text-neutral-400 hover:text-white transition ml-2"
                  aria-label={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted ? (
                    <VolumeX className="w-5 h-5" />
                  ) : (
                    <Volume2 className="w-5 h-5" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[11px] font-semibold tracking-wider text-neutral-400 px-2 py-0.5 rounded border border-white/10 bg-neutral-900/60">
                  {movie.quality || "4K UHD"}
                </span>
                <span className="text-[11px] font-semibold tracking-wider text-neutral-400 px-2 py-0.5 rounded border border-white/10 bg-neutral-900/60">
                  {movie.audio || "Dolby Atmos"}
                </span>
                <button
                  onClick={handleFullscreen}
                  className="text-neutral-400 hover:text-white transition ml-1"
                  aria-label="Fullscreen"
                >
                  <Maximize className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
