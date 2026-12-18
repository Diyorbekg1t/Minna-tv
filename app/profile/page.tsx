"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  ShieldCheck,
  Sliders,
  LogOut,
  Edit3,
  Check,
  Play,
  Trash2,
  Tv,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useTrailer } from "../context/TrailerContext";
import { allCatalogMovies, Movie } from "../data";

interface ContinueWatchingItem {
  movie: Movie;
  progressPercent: number;
  remainingTime: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const { isAuthenticated, user, updateProfile, logout, toggleWatchlist } = useAuth();
  const { openTrailer } = useTrailer();

  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user.name);
  const [editEmail, setEditEmail] = useState(user.email);
  const [showManageSubModal, setShowManageSubModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // If not authenticated, prompt to sign in
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4 pt-24 pb-16">
        <div className="max-w-md w-full p-8 rounded-3xl bg-[#0c0c0e]/90 border border-white/15 backdrop-blur-2xl text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-white/10 mx-auto flex items-center justify-center text-neutral-400">
            <User className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Sign In Required
          </h1>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Please sign in to access your personal watchlist, streaming preferences, and subscription details.
          </p>
          <Link
            href="/signin"
            className="inline-flex items-center justify-center w-full h-12 rounded-full bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition"
          >
            Go to Sign In
          </Link>
        </div>
      </div>
    );
  }

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name: editName, email: editEmail });
    setIsEditing(false);
    showToast("Profile details updated successfully.");
  };

  const handleSignOut = () => {
    logout();
    router.push("/signin");
  };

  // Build continue watching and watchlist items
  const watchlistMovies = allCatalogMovies.filter((m) =>
    user.watchlist.includes(m.id)
  );

  const continueWatchingList: ContinueWatchingItem[] = [
    {
      movie: allCatalogMovies.find((m) => m.id === 1) || allCatalogMovies[0],
      progressPercent: 78,
      remainingTime: "12m left • S2:E4",
    },
    {
      movie: allCatalogMovies.find((m) => m.id === 102) || allCatalogMovies[1],
      progressPercent: 45,
      remainingTime: "28m left • S1:E7",
    },
    {
      movie: allCatalogMovies.find((m) => m.id === 104) || allCatalogMovies[3],
      progressPercent: 91,
      remainingTime: "5m left • S2:E10",
    },
    {
      movie: allCatalogMovies.find((m) => m.id === 201) || allCatalogMovies[4],
      progressPercent: 32,
      remainingTime: "1h 14m left",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans pt-28 sm:pt-36 pb-24">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 bg-neutral-900/95 border border-white/20 text-white text-xs px-4 py-2.5 rounded-full shadow-2xl backdrop-blur-md animate-modal-in flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-6 sm:px-12 space-y-12">
        {/* 1. Profile Header */}
        <section className="relative p-6 sm:p-10 rounded-[24px] bg-[#161617]/90 backdrop-blur-xl border border-white/10 overflow-hidden shadow-2xl">
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-[90px] pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start justify-between gap-6 text-center md:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              {/* Large Circular Avatar with subtle glow */}
              <div className="relative group">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-white/30 shadow-[0_0_25px_rgba(255,255,255,0.15)] bg-neutral-900">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 rounded-full bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-xs text-white cursor-pointer"
                  onClick={() => setIsEditing(!isEditing)}
                >
                  <Edit3 className="w-4 h-4" />
                </div>
              </div>

              {/* Name & Account Details */}
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    {user.name}
                  </h1>
                  {user.isGoogleConnected && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-[11px] font-medium text-neutral-200">
                      {/* Official Google 4-color SVG */}
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" aria-hidden="true">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                      </svg>
                      <span>Google Account Connected</span>
                    </span>
                  )}
                </div>

                <p className="text-sm text-[#a1a1a6]">
                  {user.email}
                </p>

                <div className="pt-1 flex flex-wrap items-center justify-center md:justify-start gap-3 text-[13px] text-[#a1a1a6]">
                  <span className="flex items-center gap-1.5 text-[#d2d2d7]">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    Verified Subscriber
                  </span>
                  <span>&middot;</span>
                  <span>Member since 2024</span>
                </div>
              </div>
            </div>

            {/* Edit Profile Pill Button */}
            <div>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white transition-all active:scale-95 cursor-pointer flex items-center gap-2"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{isEditing ? "Close Editor" : "Edit Profile"}</span>
              </button>
            </div>
          </div>

          {/* Inline Edit Form */}
          {isEditing && (
            <form
              onSubmit={handleSaveProfile}
              className="mt-6 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 animate-modal-in"
            >
              <div>
                <label className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full h-11 px-4 rounded-xl bg-neutral-900 border border-white/15 text-sm text-white focus:outline-none focus:border-white/40"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  className="w-full h-11 px-4 rounded-xl bg-neutral-900 border border-white/15 text-sm text-white focus:outline-none focus:border-white/40"
                  required
                />
              </div>

              <div className="sm:col-span-2 flex justify-end gap-3 mt-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 rounded-full text-xs text-neutral-400 hover:text-white transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-full bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition"
                >
                  Save Changes
                </button>
              </div>
            </form>
          )}
        </section>

        {/* 2. Subscription Card */}
        <section className="p-6 sm:p-8 rounded-[24px] bg-[#161617]/90 backdrop-blur-xl border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl relative overflow-hidden">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-neutral-200 to-neutral-600 p-[1px] shrink-0">
              <div className="w-full h-full rounded-[15px] bg-black flex items-center justify-center">
                <Tv className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2">
                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-white/20 text-white">
                  Active
                </span>
                <span className="text-xs text-neutral-400">All Access Pass</span>
              </div>
              <h2 className="text-xl font-bold tracking-tight text-white">
                {user.plan}
              </h2>
              <p className="text-[13px] sm:text-sm text-[#a1a1a6]">
                Next automatic billing date:{" "}
                <span className="text-[#f5f5f7] font-medium">{user.billingDate}</span> ($99.00 / year)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={() => setShowManageSubModal(true)}
              className="flex-1 md:flex-none px-6 py-3 rounded-full bg-white text-black font-semibold text-xs sm:text-sm hover:bg-neutral-200 active:scale-95 transition-all shadow-md cursor-pointer"
            >
              Manage Subscription
            </button>
          </div>
        </section>

        {/* 3. Continue Watching Horizontal Carousel */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              <span>Continue Watching</span>
              <span className="text-xs text-neutral-400 font-normal">
                ({continueWatchingList.length})
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {continueWatchingList.map(({ movie, progressPercent, remainingTime }) => (
              <div
                key={movie.id}
                onClick={() => openTrailer(movie)}
                className="group relative rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 card-glow cursor-pointer"
              >
                <div className="relative aspect-video w-full overflow-hidden">
                  <img
                    src={movie.backdropImage || movie.posterImage}
                    alt={movie.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />

                  {/* Play Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shadow-lg pl-0.5">
                      <Play className="w-4 h-4 fill-black" />
                    </div>
                  </div>

                  {/* Progress Bar Container */}
                  <div className="absolute bottom-0 inset-x-0 h-1 bg-white/20">
                    <div
                      className="h-full bg-white transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                <div className="p-3.5 space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[15px] font-semibold text-[#f5f5f7] truncate">
                      {movie.title}
                    </h3>
                  </div>
                  <p className="text-xs text-[#a1a1a6] tabular-nums">{remainingTime}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. My Saved Watchlist */}
        <section id="watchlist" className="space-y-4 scroll-mt-24">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              <span>My Watchlist</span>
              <span className="text-xs text-neutral-400 font-normal">
                ({watchlistMovies.length})
              </span>
            </h2>
          </div>

          {watchlistMovies.length === 0 ? (
            <div className="p-12 text-center rounded-[20px] bg-[#161617]/70 border border-white/10 space-y-4">
              <p className="text-[15px] text-[#a1a1a6]">
                Your watchlist is currently empty. Explore our catalog and tap &quot;+&quot; on any title to save it here.
              </p>
              <Link
                href="/movies"
                className="inline-block px-6 py-2.5 rounded-full bg-white text-[#1d1d1f] text-[13px] font-semibold hover:bg-[#e8e8ed] transition"
              >
                Browse Movies
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {watchlistMovies.map((movie) => (
                <div
                  key={movie.id}
                  className="group relative rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 card-glow"
                >
                  <div
                    onClick={() => openTrailer(movie)}
                    className="relative aspect-video w-full overflow-hidden cursor-pointer"
                  >
                    <img
                      src={movie.backdropImage || movie.posterImage}
                      alt={movie.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />

                    {/* Play Hover Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shadow-lg pl-0.5">
                        <Play className="w-4 h-4 fill-black" />
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-[15px] font-semibold text-[#f5f5f7] truncate">
                        {movie.title}
                      </h3>
                      <p className="text-xs text-[#a1a1a6] truncate">
                        {movie.genre}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        toggleWatchlist(movie.id);
                        showToast(`Removed "${movie.title}" from watchlist.`);
                      }}
                      className="p-1.5 rounded-lg text-neutral-400 hover:text-rose-400 hover:bg-rose-500/10 transition shrink-0 cursor-pointer"
                      title="Remove from watchlist"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 5. Account Settings & Streaming Preferences */}
        <section
          id="settings"
          className="p-6 sm:p-8 rounded-[24px] bg-[#161617]/90 backdrop-blur-xl border border-white/10 space-y-6 shadow-xl scroll-mt-24"
        >
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <Sliders className="w-5 h-5 text-white" />
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white">
              Playback & Streaming Preferences
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Playback Quality */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider">
                Video Streaming Quality
              </label>
              <select
                value={user.playbackQuality}
                onChange={(e) => {
                  updateProfile({
                    playbackQuality: e.target.value as "4K Dolby Vision" | "1080p Full HD" | "Auto",
                  });
                  showToast(`Quality updated to ${e.target.value}`);
                }}
                className="w-full h-12 px-4 rounded-xl bg-neutral-900 border border-white/15 text-sm text-white focus:outline-none focus:border-white/40 cursor-pointer"
              >
                <option value="4K Dolby Vision">4K UHD Dolby Vision (Best Quality)</option>
                <option value="1080p Full HD">1080p Full HD (Balanced Data)</option>
                <option value="Auto">Auto (Adapts to Network Speed)</option>
              </select>
              <p className="text-xs text-[#a1a1a6] leading-relaxed">
                Delivers up to 4K resolution with high dynamic range and wide color gamut.
              </p>
            </div>

            {/* Language & Subtitles */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider">
                Preferred Audio Language
              </label>
              <select
                value={user.language}
                onChange={(e) => {
                  updateProfile({ language: e.target.value });
                  showToast(`Language set to ${e.target.value}`);
                }}
                className="w-full h-12 px-4 rounded-xl bg-neutral-900 border border-white/15 text-sm text-white focus:outline-none focus:border-white/40 cursor-pointer"
              >
                <option value="English (US)">English (Original 5.1 / Atmos)</option>
                <option value="Spanish (Latin America)">Spanish (Español)</option>
                <option value="French (France)">French (Français)</option>
                <option value="German">German (Deutsch)</option>
                <option value="Japanese">Japanese (日本語)</option>
              </select>
              <p className="text-xs text-[#a1a1a6] leading-relaxed">
                Audio will automatically default to this track when available.
              </p>
            </div>

            {/* Subtitles */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-neutral-300 uppercase tracking-wider">
                Default Subtitles
              </label>
              <select
                value={user.subtitles}
                onChange={(e) => {
                  updateProfile({ subtitles: e.target.value });
                  showToast(`Subtitles set to ${e.target.value}`);
                }}
                className="w-full h-12 px-4 rounded-xl bg-neutral-900 border border-white/15 text-sm text-white focus:outline-none focus:border-white/40 cursor-pointer"
              >
                <option value="English [CC]">English [Closed Captions]</option>
                <option value="Off">Off</option>
                <option value="Spanish">Spanish</option>
                <option value="French">French</option>
              </select>
            </div>

            {/* Autoplay Trailers Toggle */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-neutral-900/60 border border-white/10">
              <div className="space-y-1 pr-4">
                <span className="text-[15px] font-semibold text-[#f5f5f7]">
                  Autoplay Video Trailers
                </span>
                <p className="text-xs text-[#a1a1a6] leading-relaxed">
                  Automatically preview cinematic previews while browsing hero billboard.
                </p>
              </div>

              {/* Apple-style Animated Toggle Switch */}
              <button
                type="button"
                onClick={() => {
                  const nextVal = !user.autoplayTrailers;
                  updateProfile({ autoplayTrailers: nextVal });
                  showToast(nextVal ? "Autoplay enabled" : "Autoplay disabled");
                }}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  user.autoplayTrailers ? "bg-white" : "bg-neutral-800"
                }`}
                aria-label="Toggle autoplay trailers"
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full shadow-lg ring-0 transition duration-200 ease-in-out ${
                    user.autoplayTrailers
                      ? "translate-x-5 bg-black"
                      : "translate-x-0 bg-neutral-400"
                  }`}
                />
              </button>
            </div>
          </div>
        </section>

        {/* 6. Danger Zone / Footer Action */}
        <section className="p-6 sm:p-8 rounded-3xl bg-rose-950/10 border border-rose-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-rose-400">
              Sign Out of minna tv
            </h3>
            <p className="text-xs text-neutral-400 mt-0.5">
              You will be signed out from this browser session. Your watchlist and preferences will be preserved.
            </p>
          </div>

          <button
            onClick={handleSignOut}
            className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 font-semibold text-xs sm:text-sm transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </section>
      </div>

      {/* Subscription Management Modal */}
      {showManageSubModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-modal-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowManageSubModal(false);
          }}
        >
          <div className="relative w-full max-w-md rounded-3xl bg-[#0c0c0e] border border-white/15 p-7 text-white space-y-5 shadow-2xl">
            <h3 className="text-xl font-bold">Manage Subscription</h3>
            <div className="p-4 rounded-xl bg-neutral-900 border border-white/10 space-y-1">
              <span className="text-[10px] uppercase font-bold text-emerald-400">
                Current Tier
              </span>
              <div className="text-base font-bold">{user.plan}</div>
              <div className="text-xs text-neutral-400">
                Renews on {user.billingDate} at $99.00/year
              </div>
            </div>

            <div className="space-y-2 text-xs text-neutral-400">
              <p>• Includes 4K UHD streaming on unlimited screens</p>
              <p>• Dolby Atmos and Spatial Audio enabled</p>
              <p>• Family sharing with up to 5 members</p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => {
                  showToast("Payment method updated.");
                  setShowManageSubModal(false);
                }}
                className="flex-1 py-2.5 rounded-full bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition"
              >
                Update Payment
              </button>
              <button
                onClick={() => setShowManageSubModal(false)}
                className="flex-1 py-2.5 rounded-full bg-neutral-800 text-white font-semibold text-xs hover:bg-neutral-700 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
