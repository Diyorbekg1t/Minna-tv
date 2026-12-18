import React from "react";
import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  const exploreLinks = [
    { label: "Home", href: "/" },
    { label: "Movies", href: "/movies" },
    { label: "TV Shows", href: "/tv-shows" },
    { label: "Originals", href: "/originals" },
    { label: "Categories", href: "/categories" },
  ];

  const accountLinks = [
    { label: "My Profile", href: "/profile" },
    { label: "Watchlist", href: "/profile#watchlist" },
    { label: "Playback Settings", href: "/profile#settings" },
    { label: "Sign In", href: "/signin" },
  ];

  return (
    <footer className="mt-16 border-t border-white/[0.1] bg-[#0a0a0c] text-[#a1a1a6] py-14 px-5 sm:px-8">
      <div className="max-w-[1060px] mx-auto space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-6 space-y-3">
            <Logo size="sm" />
            <p className="text-[13px] leading-relaxed text-[#a1a1a6] max-w-md">
              minna tv is a cinematic streaming platform built for effortless viewing in 4K Dolby Vision, Spatial Audio, and interactive multi-language subtitles.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#f5f5f7]">
              Explore
            </h3>
            <ul className="space-y-2 text-[13px]">
              {exploreLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#a1a1a6] hover:text-[#f5f5f7] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#f5f5f7]">
              Account
            </h3>
            <ul className="space-y-2 text-[13px]">
              {accountLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#a1a1a6] hover:text-[#f5f5f7] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-[#86868b] gap-4">
          <p>
            Copyright &copy; 2026 minna tv Inc. All rights reserved. Strictly no affiliation with Apple Inc.
          </p>
          <span>United States (English)</span>
        </div>
      </div>
    </footer>
  );
}
