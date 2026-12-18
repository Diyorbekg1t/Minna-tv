import React from "react";
import Link from "next/link";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function Logo({ className = "", size = "md" }: LogoProps) {
  const iconSizes = {
    sm: "w-5 h-5",
    md: "w-6 h-6",
    lg: "w-8 h-8",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 font-sans tracking-tight transition-opacity hover:opacity-90 ${className}`}
      aria-label="minna tv Home"
    >
      {/* Sleek Minimalist Cinematic Prism/Screen Mark */}
      <div
        className={`${iconSizes[size]} relative flex items-center justify-center rounded-lg bg-gradient-to-br from-neutral-200 via-neutral-400 to-neutral-700 p-[1px] shadow-sm transition-transform duration-300 group-hover:scale-105`}
      >
        <div className="flex h-full w-full items-center justify-center rounded-[7px] bg-black">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-3.5 h-3.5 text-white"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="2" y="3" width="20" height="14" rx="3" />
            <path d="M8 21h8" />
            <path d="M12 17v4" />
          </svg>
        </div>
      </div>

      {/* Brand Text: strictly "minna tv" (NO + symbol) */}
      <div className={`flex items-baseline gap-1.5 font-bold ${textSizes[size]}`}>
        <span className="text-white tracking-tight font-semibold">minna</span>
        <span className="text-neutral-400 font-light tracking-wide text-[0.88em]">tv</span>
      </div>
    </Link>
  );
}
