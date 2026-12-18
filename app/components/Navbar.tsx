"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  X,
  User,
  Menu,
  Play,
  Bookmark,
  Settings,
  LogOut,
  ChevronDown,
} from "lucide-react";
import Logo from "./Logo";
import { allCatalogMovies } from "../data";
import { useTrailer } from "../context/TrailerContext";
import { useAuth } from "../context/AuthContext";

interface NavItem {
  name: string;
  href: string;
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { openTrailer } = useTrailer();
  const { isAuthenticated, user, logout } = useAuth();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const [profileDropdownPath, setProfileDropdownPath] = useState<string | null>(null);
  const mobileMenuOpen = mobileMenuPath === pathname;
  const isProfileDropdownOpen = profileDropdownPath === pathname;

  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const profileDropdownRef = useRef<HTMLDivElement>(null);

  const navLinks: NavItem[] = [
    { name: "Home", href: "/" },
    { name: "Movies", href: "/movies" },
    { name: "TV Shows", href: "/tv-shows" },
    { name: "Originals", href: "/originals" },
    { name: "Categories", href: "/categories" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  // Close search on Escape or outside click
  useEffect(() => {
    if (!isSearchOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSearchOpen(false);
        setSearchQuery("");
      }
    };
    const handleOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleOutside);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleOutside);
    };
  }, [isSearchOpen]);

  // Click outside to close profile dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        profileDropdownRef.current &&
        !profileDropdownRef.current.contains(e.target as Node)
      ) {
        setProfileDropdownPath(null);
      }
    };
    if (isProfileDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isProfileDropdownOpen]);

  const handleSignOut = () => {
    logout();
    setProfileDropdownPath(null);
    router.push("/signin");
  };

  // Filter movies for live search preview
  const searchResults = searchQuery.trim()
    ? allCatalogMovies.filter(
        (m) =>
          m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          m.genre.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-[#121214]/90 backdrop-blur-2xl backdrop-saturate-[180%] border-b border-white/[0.1] shadow-lg"
          : "bg-[#121214]/70 backdrop-blur-2xl backdrop-saturate-[180%] border-b border-white/[0.07]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 h-12 sm:h-[52px] flex items-center justify-between gap-4">
        {/* Left: minna tv Brand Logo */}
        <div className="flex items-center gap-7">
          <Logo size="sm" />

          {/* Center Nav Links (Desktop) */}
          <nav className="hidden md:flex items-center space-x-6 text-[13px] font-normal tracking-[-0.01em]">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname.startsWith(link.href + "/");

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative py-1 transition-colors duration-200 ${
                    isActive
                      ? "text-[#f5f5f7] font-medium"
                      : "text-[#a1a1a6] hover:text-[#f5f5f7]"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white shadow-sm shadow-white" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Section: Search, Avatar / Dropdown, Auth Button */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Search Toggle / Input */}
          <div className="relative" ref={searchContainerRef}>
            {isSearchOpen ? (
              <div className="flex items-center bg-[#1c1c1e]/95 border border-white/20 rounded-full px-3.5 py-1.5 sm:w-64 w-44 transition-all duration-300">
                <Search className="w-4 h-4 text-[#a1a1a6] shrink-0 mr-2" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Titles, genres..."
                  className="bg-transparent text-[#f5f5f7] placeholder-[#86868b] text-[13px] focus:outline-none w-full"
                />
                <button
                  onClick={() => {
                    setIsSearchOpen(false);
                    setSearchQuery("");
                  }}
                  className="text-[#a1a1a6] hover:text-white p-0.5 cursor-pointer"
                  aria-label="Close search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsSearchOpen(true)}
                className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.14] active:scale-95 flex items-center justify-center text-[#d2d2d7] hover:text-white transition cursor-pointer"
                aria-label="Search movies"
              >
                <Search className="w-4 h-4" />
              </button>
            )}

            {/* Instant Search Dropdown Popover */}
            {isSearchOpen && searchQuery.trim() && (
              <div className="absolute right-0 top-12 w-80 sm:w-96 rounded-2xl bg-[#161617]/95 backdrop-blur-2xl border border-white/15 shadow-2xl p-3 z-50 animate-modal-in">
                <div className="text-xs font-semibold text-[#a1a1a6] px-3 py-1.5 uppercase tracking-wider">
                  Matches ({searchResults.length})
                </div>
                {searchResults.length === 0 ? (
                  <div className="py-6 text-center text-[13px] text-[#86868b]">
                    No titles found for &quot;{searchQuery}&quot;
                  </div>
                ) : (
                  <div className="max-h-80 overflow-y-auto space-y-1 mt-1 scrollbar-hide">
                    {searchResults.map((m) => (
                      <button
                        key={m.id}
                        onClick={() => {
                          openTrailer(m);
                          setIsSearchOpen(false);
                          setSearchQuery("");
                        }}
                        className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/10 transition text-left group cursor-pointer"
                      >
                        <img
                          src={m.posterImage}
                          alt={m.title}
                          className="w-14 h-9 rounded-lg object-cover bg-neutral-900 shrink-0 border border-white/10"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-[14px] font-medium text-[#f5f5f7] truncate group-hover:text-white">
                            {m.title}
                          </div>
                          <div className="text-[12px] text-[#a1a1a6] truncate">
                            {m.genre} &middot; {m.year}
                          </div>
                        </div>
                        <Play className="w-4 h-4 text-[#a1a1a6] group-hover:text-white shrink-0 ml-1" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Authenticated State: User Avatar with Dropdown */}
          {isAuthenticated ? (
            <div className="relative" ref={profileDropdownRef}>
              <button
                onClick={() => setProfileDropdownPath(isProfileDropdownOpen ? null : pathname)}
                className={`relative flex items-center gap-2 p-1 rounded-full transition-all duration-200 cursor-pointer ${
                  isProfileDropdownOpen
                    ? "ring-2 ring-white/40 bg-white/10"
                    : "hover:ring-1 hover:ring-white/20"
                }`}
                aria-label="User Profile Menu"
              >
                <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border border-white/20 bg-neutral-800 shadow-sm">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-white/5" />
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-400 hidden sm:inline" />
              </button>

              {/* Minimalist Glassmorphism Dropdown Menu */}
              {isProfileDropdownOpen && (
                <div className="absolute right-0 top-12 w-64 rounded-2xl bg-[#0c0c0e]/95 backdrop-blur-2xl border border-white/15 p-2 shadow-2xl shadow-black/80 z-50 animate-modal-in text-white">
                  {/* User Info Header */}
                  <div className="p-3 border-b border-white/10 mb-1">
                    <div className="text-xs font-semibold text-white truncate">
                      {user.name}
                    </div>
                    <div className="text-[11px] text-neutral-400 truncate">
                      {user.email}
                    </div>
                    {user.isGoogleConnected && (
                      <span className="inline-flex items-center gap-1.5 mt-2 px-2 py-0.5 rounded-full bg-white/10 text-[10px] text-neutral-300 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        Google Connected
                      </span>
                    )}
                  </div>

                  {/* Dropdown Links */}
                  <div className="space-y-0.5">
                    <Link
                      href="/profile"
                      onClick={() => setProfileDropdownPath(null)}
                      className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-neutral-200 hover:text-white hover:bg-white/10 transition"
                    >
                      <User className="w-4 h-4 text-neutral-400" />
                      <span>My Profile</span>
                    </Link>

                    <Link
                      href="/profile#watchlist"
                      onClick={() => setProfileDropdownPath(null)}
                      className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-neutral-200 hover:text-white hover:bg-white/10 transition"
                    >
                      <Bookmark className="w-4 h-4 text-neutral-400" />
                      <span>Watchlist</span>
                    </Link>

                    <Link
                      href="/profile#settings"
                      onClick={() => setProfileDropdownPath(null)}
                      className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-neutral-200 hover:text-white hover:bg-white/10 transition"
                    >
                      <Settings className="w-4 h-4 text-neutral-400" />
                      <span>Account Settings</span>
                    </Link>
                  </div>

                  {/* Sign Out Action */}
                  <div className="border-t border-white/10 mt-1.5 pt-1.5">
                    <button
                      onClick={handleSignOut}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition cursor-pointer text-left"
                    >
                      <LogOut className="w-4 h-4 text-rose-400" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Unauthenticated State: White Rounded Pill Sign In Button */
            <Link
              href="/signin"
              className={`text-xs font-medium px-3.5 py-1.5 rounded-full active:scale-95 transition-all duration-200 shadow-sm ${
                pathname === "/signin"
                  ? "bg-white/20 text-white border border-white/30 hover:bg-white/30"
                  : "bg-white text-[#1d1d1f] hover:bg-[#e8e8ed]"
              }`}
            >
              Sign In
            </Link>
          )}

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuPath(mobileMenuOpen ? null : pathname)}
            className="md:hidden w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-neutral-300 hover:text-white transition cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-2xl border-b border-white/10 px-6 py-5 animate-modal-in">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname.startsWith(link.href + "/");

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuPath(null)}
                  className={`text-left text-base font-medium py-1.5 transition flex items-center justify-between ${
                    isActive ? "text-white font-bold" : "text-neutral-400 hover:text-white"
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-white shadow-sm shadow-white" />
                  )}
                </Link>
              );
            })}

            {/* Profile link in mobile drawer if authenticated */}
            {isAuthenticated ? (
              <div className="pt-4 border-t border-white/10 space-y-2">
                <Link
                  href="/profile"
                  onClick={() => setMobileMenuPath(null)}
                  className="flex items-center gap-3 py-1.5 text-white font-medium text-sm"
                >
                  <User className="w-4 h-4 text-neutral-400" />
                  <span>My Profile ({user.name})</span>
                </Link>
                <button
                  onClick={handleSignOut}
                  className="flex items-center gap-3 py-1.5 text-rose-400 font-medium text-sm"
                >
                  <LogOut className="w-4 h-4 text-rose-400" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="pt-4 border-t border-white/10">
                <Link
                  href="/signin"
                  onClick={() => setMobileMenuPath(null)}
                  className="block text-center bg-white text-black font-semibold py-2.5 rounded-full text-sm"
                >
                  Sign In
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}